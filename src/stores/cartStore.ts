import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ShopifyProduct, storefrontApiRequest } from '@/lib/shopify';

export interface CartItem {
  lineId: string | null;
  product: ShopifyProduct;
  variantId: string;
  variantTitle: string;
  price: { amount: string; currencyCode: string };
  quantity: number;
  selectedOptions: Array<{ name: string; value: string }>;
}

interface CartStore {
  items: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  isLoading: boolean;
  isSyncing: boolean;
  addItem: (item: Omit<CartItem, 'lineId'>) => Promise<void>;
  updateQuantity: (variantId: string, quantity: number) => Promise<void>;
  removeItem: (variantId: string) => Promise<void>;
  clearCart: () => void;
  syncCart: () => Promise<void>;
  getCheckoutUrl: () => string | null;
}

const CART_QUERY = `query cart($id: ID!) { cart(id: $id) { id totalQuantity } }`;

const CART_CREATE_MUTATION = `
  mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
        lines(first: 100) { edges { node { id merchandise { ... on ProductVariant { id } } } } }
      }
      userErrors { field message }
    }
  }
`;

const CART_LINES_ADD_MUTATION = `
  mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        lines(first: 100) { edges { node { id merchandise { ... on ProductVariant { id } } } } }
      }
      userErrors { field message }
    }
  }
`;

const CART_LINES_UPDATE_MUTATION = `
  mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { id }
      userErrors { field message }
    }
  }
`;

const CART_LINES_REMOVE_MUTATION = `
  mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { id }
      userErrors { field message }
    }
  }
`;

function formatCheckoutUrl(checkoutUrl: string): string {
  try {
    const url = new URL(checkoutUrl);
    url.searchParams.set('channel', 'online_store');
    return url.toString();
  } catch {
    return checkoutUrl;
  }
}

function isCartNotFoundError(userErrors: Array<{ field: string[] | null; message: string }>): boolean {
  return userErrors.some(e => e.message.toLowerCase().includes('cart not found') || e.message.toLowerCase().includes('does not exist'));
}

async function createShopifyCart(item: CartItem): Promise<{ cartId: string; checkoutUrl: string; lineId: string } | null> {
  try {
    const data = await storefrontApiRequest(CART_CREATE_MUTATION, {
      input: { lines: [{ quantity: item.quantity, merchandiseId: item.variantId }] },
    });
    if (data?.data?.cartCreate?.userErrors?.length > 0) return null;
    const cart = data?.data?.cartCreate?.cart;
    if (!cart?.checkoutUrl) return null;
    const lineId = cart.lines?.edges?.[0]?.node?.id;
    if (!lineId) return null;
    return { cartId: cart.id, checkoutUrl: formatCheckoutUrl(cart.checkoutUrl), lineId };
  } catch (err) {
    return null;
  }
}

async function addLineToShopifyCart(cartId: string, item: CartItem): Promise<{ success: boolean; lineId?: string; cartNotFound?: boolean }> {
  try {
    const data = await storefrontApiRequest(CART_LINES_ADD_MUTATION, {
      cartId,
      lines: [{ quantity: item.quantity, merchandiseId: item.variantId }],
    });
    const userErrors = data?.data?.cartLinesAdd?.userErrors || [];
    if (isCartNotFoundError(userErrors)) return { success: false, cartNotFound: true };
    if (userErrors.length > 0) return { success: false };
    const lines = data?.data?.cartLinesAdd?.cart?.lines?.edges || [];
    const newLine = lines.find((l: { node: { id: string; merchandise: { id: string } } }) => l.node.merchandise.id === item.variantId);
    return { success: true, lineId: newLine?.node?.id };
  } catch (err) {
    return { success: false };
  }
}

async function updateShopifyCartLine(cartId: string, lineId: string, quantity: number): Promise<{ success: boolean; cartNotFound?: boolean }> {
  try {
    const data = await storefrontApiRequest(CART_LINES_UPDATE_MUTATION, { cartId, lines: [{ id: lineId, quantity }] });
    const userErrors = data?.data?.cartLinesUpdate?.userErrors || [];
    if (isCartNotFoundError(userErrors)) return { success: false, cartNotFound: true };
    if (userErrors.length > 0) return { success: false };
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

async function removeLineFromShopifyCart(cartId: string, lineId: string): Promise<{ success: boolean; cartNotFound?: boolean }> {
  try {
    const data = await storefrontApiRequest(CART_LINES_REMOVE_MUTATION, { cartId, lineIds: [lineId] });
    const userErrors = data?.data?.cartLinesRemove?.userErrors || [];
    if (isCartNotFoundError(userErrors)) return { success: false, cartNotFound: true };
    if (userErrors.length > 0) return { success: false };
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      isLoading: false,
      isSyncing: false,

      addItem: async (item) => {
        const { items, cartId, clearCart } = get();
        const existingIndex = items.findIndex(i => i.variantId === item.variantId);
        set({ isLoading: true });

        try {
          if (existingIndex >= 0) {
            // Update quantity for existing item
            const existingItem = items[existingIndex];
            const newQuantity = existingItem.quantity + item.quantity;
            
            if (cartId && existingItem.lineId && !existingItem.lineId.startsWith('local-line-')) {
              const res = await updateShopifyCartLine(cartId, existingItem.lineId, newQuantity);
              if (res.cartNotFound) {
                clearCart();
              }
            }

            const updatedItems = [...get().items];
            updatedItems[existingIndex] = {
              ...existingItem,
              quantity: newQuantity,
            };
            set({ items: updatedItems });
          } else {
            // New item being added
            let lineId: string | null = `local-line-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
            
            if (!cartId) {
              const result = await createShopifyCart({ ...item, lineId: null });
              if (result) {
                set({
                  cartId: result.cartId,
                  checkoutUrl: result.checkoutUrl,
                  items: [...get().items, { ...item, lineId: result.lineId }],
                });
                return;
              }
            } else {
              const result = await addLineToShopifyCart(cartId, { ...item, lineId: null });
              if (result.success && result.lineId) {
                lineId = result.lineId;
              } else if (result.cartNotFound) {
                clearCart();
              }
            }

            // Always add to Zustand cart items array regardless of Shopify API status
            set({
              items: [...get().items, { ...item, lineId }],
            });
          }
        } catch (error) {
          console.error('Failed to sync item with Shopify API, adding locally:', error);
          const currentItems = get().items;
          const idx = currentItems.findIndex(i => i.variantId === item.variantId);
          if (idx >= 0) {
            const updated = [...currentItems];
            updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + item.quantity };
            set({ items: updated });
          } else {
            set({
              items: [...currentItems, { ...item, lineId: `local-line-${Date.now()}` }],
            });
          }
        } finally {
          set({ isLoading: false });
        }
      },

      updateQuantity: async (variantId, quantity) => {
        if (quantity <= 0) {
          await get().removeItem(variantId);
          return;
        }
        const { items, cartId, clearCart } = get();
        const existingItem = items.find(i => i.variantId === variantId);
        if (!existingItem) return;

        set({ isLoading: true });
        try {
          if (cartId && existingItem.lineId && !existingItem.lineId.startsWith('local-line-')) {
            const result = await updateShopifyCartLine(cartId, existingItem.lineId, quantity);
            if (result.cartNotFound) {
              clearCart();
            }
          }
        } catch (error) {
          console.error('Failed to update Shopify cart line quantity:', error);
        } finally {
          set({
            items: get().items.map(i => i.variantId === variantId ? { ...i, quantity } : i),
            isLoading: false,
          });
        }
      },

      removeItem: async (variantId) => {
        const { items, cartId, clearCart } = get();
        const item = items.find(i => i.variantId === variantId);
        if (!item) return;

        set({ isLoading: true });
        try {
          if (cartId && item.lineId && !item.lineId.startsWith('local-line-')) {
            const result = await removeLineFromShopifyCart(cartId, item.lineId);
            if (result.cartNotFound) {
              clearCart();
            }
          }
        } catch (error) {
          console.error('Failed to remove Shopify cart line:', error);
        } finally {
          const newItems = get().items.filter(i => i.variantId !== variantId);
          if (newItems.length === 0) {
            clearCart();
          } else {
            set({ items: newItems, isLoading: false });
          }
        }
      },

      clearCart: () => set({ items: [], cartId: null, checkoutUrl: null }),
      getCheckoutUrl: () => get().checkoutUrl,

      syncCart: async () => {
        const { cartId, isSyncing, clearCart } = get();
        if (!cartId || isSyncing || !cartId.startsWith('gid://')) return;
        set({ isSyncing: true });
        try {
          const data = await storefrontApiRequest(CART_QUERY, { id: cartId });
          if (!data) return;
          const cart = data?.data?.cart;
          if (!cart || cart.totalQuantity === 0) clearCart();
        } catch (error) {
          console.error('Failed to sync cart:', error);
        } finally {
          set({ isSyncing: false });
        }
      },
    }),
    {
      name: 'shopify-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, cartId: state.cartId, checkoutUrl: state.checkoutUrl }),
    }
  )
);
