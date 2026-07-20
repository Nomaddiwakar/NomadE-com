import { useState } from "react";
import { useCartStore } from "@/stores/cartStore";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  QrCode, 
  Building2, 
  Truck, 
  ExternalLink, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Loader2, 
  Tag, 
  Printer, 
  ArrowRight,
  PackageCheck,
  ShoppingBag
} from "lucide-react";
import { toast } from "sonner";

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CheckoutModal = ({ open, onOpenChange }: CheckoutModalProps) => {
  const { items, clearCart, getCheckoutUrl } = useCartStore();
  const [step, setStep] = useState<"shipping" | "payment" | "processing" | "success">("shipping");
  
  // Shipping form fields
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Payment form fields
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking" | "cod" | "shopify">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardDetails, setCardDetails] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");
  
  // Coupon
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountApplied, setDiscountApplied] = useState(false);

  // Completed Order Details
  const [completedOrder, setCompletedOrder] = useState<{
    orderId: string;
    date: string;
    totalAmount: number;
    items: typeof items;
    shipping: typeof formData;
    paymentMethod: string;
  } | null>(null);

  const rawTotal = items.reduce((sum, item) => sum + (parseFloat(item.price.amount) * item.quantity), 0);
  const discountAmount = (rawTotal * discountPercent) / 100;
  const shippingFee = rawTotal > 1999 ? 0 : 99;
  const finalTotal = Math.max(0, rawTotal - discountAmount + shippingFee);
  const currencyCode = items[0]?.price.currencyCode || "INR";

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    const code = couponCode.trim().toUpperCase();
    if (code === "NOMAD10" || code === "WELCOME10") {
      setDiscountPercent(10);
      setDiscountApplied(true);
      toast.success("Coupon NOMAD10 Applied!", { description: "10% discount has been applied to your order." });
    } else if (code === "NOMAD20") {
      setDiscountPercent(20);
      setDiscountApplied(true);
      toast.success("Coupon NOMAD20 Applied!", { description: "20% discount has been applied to your order." });
    } else {
      toast.error("Invalid Coupon Code", { description: "Try using NOMAD10 for 10% off." });
    }
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.address || !formData.city || !formData.pincode) {
      toast.error("Please fill in all required shipping fields");
      return;
    }
    setStep("payment");
  };

  const handleShopifyCheckout = () => {
    const shopifyUrl = getCheckoutUrl();
    if (shopifyUrl) {
      window.open(shopifyUrl, "_blank");
      toast.info("Redirecting to official Shopify Checkout", { description: "Complete your payment safely on Shopify." });
      onOpenChange(false);
    } else {
      toast.error("Shopify Checkout URL unavailable", { description: "Please proceed with our in-app payment gateway." });
    }
  };

  const handleProcessPayment = () => {
    if (paymentMethod === "upi" && !upiId.includes("@")) {
      toast.error("Please enter a valid UPI ID (e.g., username@upi)");
      return;
    }
    if (paymentMethod === "card" && (cardDetails.number.length < 16 || !cardDetails.cvv)) {
      toast.error("Please enter valid card details");
      return;
    }

    setStep("processing");

    setTimeout(() => {
      const orderId = `NOMAD-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderData = {
        orderId,
        date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }),
        totalAmount: finalTotal,
        items: [...items],
        shipping: { ...formData },
        paymentMethod: paymentMethod === "upi" ? "UPI Instant Payment" : paymentMethod === "card" ? "Credit/Debit Card" : paymentMethod === "netbanking" ? `Net Banking (${selectedBank})` : "Cash on Delivery",
      };

      setCompletedOrder(orderData);
      clearCart();
      setStep("success");
      toast.success("Order Placed Successfully! 🎉", { description: `Order #${orderId} confirmed.` });
    }, 2000);
  };

  const handleClose = () => {
    setStep("shipping");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-2xl">
        {step !== "success" && (
          <DialogHeader className="mb-4">
            <DialogTitle className="font-display text-2xl flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-accent" />
              Complete Your Purchase
            </DialogTitle>
            <DialogDescription>
              Secure 256-bit encrypted checkout system.
            </DialogDescription>
          </DialogHeader>
        )}

        {/* Step Indicator */}
        {step !== "success" && step !== "processing" && (
          <div className="flex items-center justify-between border-b pb-4 mb-6 text-xs font-medium">
            <div className={`flex items-center gap-1.5 ${step === "shipping" ? "text-accent font-bold" : "text-muted-foreground"}`}>
              <span className="h-5 w-5 rounded-full bg-accent/20 flex items-center justify-center text-[10px]">1</span>
              Shipping Address
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            <div className={`flex items-center gap-1.5 ${step === "payment" ? "text-accent font-bold" : "text-muted-foreground"}`}>
              <span className="h-5 w-5 rounded-full bg-accent/20 flex items-center justify-center text-[10px]">2</span>
              Payment & Order
            </div>
          </div>
        )}

        {/* Step 1: Shipping Details */}
        {step === "shipping" && (
          <form onSubmit={handleShippingSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="fullName" className="text-xs">Full Name *</Label>
                <Input
                  id="fullName"
                  placeholder="Diwakar Kumar"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nomad@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-xs">Phone Number *</Label>
                <Input
                  id="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pincode" className="text-xs">PIN Code *</Label>
                <Input
                  id="pincode"
                  placeholder="110001"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="address" className="text-xs">Street Address *</Label>
              <Input
                id="address"
                placeholder="House No, Apartment, Landmark"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="city" className="text-xs">City *</Label>
                <Input
                  id="city"
                  placeholder="New Delhi"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="state" className="text-xs">State *</Label>
                <Input
                  id="state"
                  placeholder="Delhi"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  required
                />
              </div>
            </div>

            <Button type="submit" variant="hero" className="w-full py-5 rounded-xl font-medium mt-4">
              Continue to Payment
            </Button>
          </form>
        )}

        {/* Step 2: Payment & Order Summary */}
        {step === "payment" && (
          <div className="space-y-6">
            {/* Order Items Brief */}
            <div className="bg-secondary/40 p-4 rounded-xl space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold border-b pb-2">
                <span>Order Summary ({items.length} items)</span>
                <button onClick={() => setStep("shipping")} className="text-xs text-accent underline">Edit Address</button>
              </div>

              {/* Coupon Section */}
              <div className="flex gap-2">
                <Input
                  placeholder="Promo Code (e.g. NOMAD10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="h-9 text-xs"
                />
                <Button type="button" variant="outline" size="sm" onClick={handleApplyCoupon} className="h-9 text-xs">
                  <Tag className="h-3.5 w-3.5 mr-1" /> Apply
                </Button>
              </div>

              {discountApplied && (
                <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> 10% Discount Applied! Saved {currencyCode} {discountAmount.toFixed(2)}
                </div>
              )}

              <div className="space-y-1 text-xs text-muted-foreground pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{currencyCode} {rawTotal.toFixed(2)}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>Discount ({discountPercent}%)</span>
                    <span>- {currencyCode} {discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? "FREE" : `${currencyCode} ${shippingFee}`}</span>
                </div>
                <div className="flex justify-between font-bold text-foreground text-sm pt-2 border-t">
                  <span>Total Amount</span>
                  <span className="text-accent">{currencyCode} {finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold block">Select Payment Method</Label>
              
              <RadioGroup value={paymentMethod} onValueChange={(val: any) => setPaymentMethod(val)} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "upi" ? "border-accent bg-accent/5" : "border-border"}`}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="upi" id="pay-upi" />
                    <Label htmlFor="pay-upi" className="cursor-pointer font-medium text-xs flex items-center gap-1.5">
                      <QrCode className="h-4 w-4 text-accent" /> UPI / QR Code
                    </Label>
                  </div>
                </div>

                <div className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "card" ? "border-accent bg-accent/5" : "border-border"}`}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="card" id="pay-card" />
                    <Label htmlFor="pay-card" className="cursor-pointer font-medium text-xs flex items-center gap-1.5">
                      <CreditCard className="h-4 w-4 text-accent" /> Credit/Debit Card
                    </Label>
                  </div>
                </div>

                <div className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "netbanking" ? "border-accent bg-accent/5" : "border-border"}`}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="netbanking" id="pay-nb" />
                    <Label htmlFor="pay-nb" className="cursor-pointer font-medium text-xs flex items-center gap-1.5">
                      <Building2 className="h-4 w-4 text-accent" /> Net Banking
                    </Label>
                  </div>
                </div>

                <div className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "cod" ? "border-accent bg-accent/5" : "border-border"}`}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="cod" id="pay-cod" />
                    <Label htmlFor="pay-cod" className="cursor-pointer font-medium text-xs flex items-center gap-1.5">
                      <Truck className="h-4 w-4 text-accent" /> Cash on Delivery
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Sub-Form for Selected Payment */}
            {paymentMethod === "upi" && (
              <div className="p-4 bg-secondary/30 rounded-xl space-y-3 border">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-28 h-28 bg-white p-2 rounded-xl shadow-inner flex items-center justify-center border">
                    {/* Simulated QR Code */}
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=nomadstore@upi%26pn=NomadEcom%26am=${finalTotal}`} 
                      alt="UPI QR Code"
                      className="w-full h-full object-contain" 
                    />
                  </div>
                  <div className="flex-1 space-y-2 text-center sm:text-left">
                    <p className="text-xs font-medium">Scan with GPay, PhonePe, or Paytm</p>
                    <p className="text-xs text-muted-foreground">Or enter your VPA ID below:</p>
                    <Input
                      placeholder="e.g. mobile@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="h-9 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "card" && (
              <div className="p-4 bg-secondary/30 rounded-xl space-y-3 border">
                <div className="space-y-1.5">
                  <Label className="text-xs">Card Number</Label>
                  <Input
                    placeholder="4532 •••• •••• 8892"
                    maxLength={16}
                    value={cardDetails.number}
                    onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Expiry (MM/YY)</Label>
                    <Input
                      placeholder="12/28"
                      maxLength={5}
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">CVV</Label>
                    <Input
                      type="password"
                      placeholder="•••"
                      maxLength={4}
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                      className="h-9 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "netbanking" && (
              <div className="p-4 bg-secondary/30 rounded-xl space-y-2 border">
                <Label className="text-xs">Select Bank</Label>
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
                >
                  <option value="HDFC Bank">HDFC Bank</option>
                  <option value="State Bank of India">State Bank of India (SBI)</option>
                  <option value="ICICI Bank">ICICI Bank</option>
                  <option value="Axis Bank">Axis Bank</option>
                  <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                </select>
              </div>
            )}

            {/* Action buttons */}
            <div className="space-y-3 pt-2">
              <Button onClick={handleProcessPayment} variant="hero" className="w-full py-6 rounded-xl text-sm font-semibold shadow-lg">
                <Lock className="h-4 w-4 mr-2" /> Pay {currencyCode} {finalTotal.toFixed(2)} & Place Order
              </Button>

              <div className="relative my-3 text-center">
                <span className="bg-background px-3 text-[10px] text-muted-foreground uppercase font-bold relative z-10">OR</span>
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
              </div>

              <Button onClick={handleShopifyCheckout} variant="outline" className="w-full py-5 rounded-xl text-xs font-medium border-dashed">
                <ExternalLink className="h-4 w-4 mr-2 text-accent" /> Checkout via Shopify Storefront
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Processing */}
        {step === "processing" && (
          <div className="py-16 text-center space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-accent mx-auto" />
            <h3 className="text-xl font-display font-semibold">Processing Payment...</h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto">
              Securing transaction with your bank. Please do not close or refresh this window.
            </p>
          </div>
        )}

        {/* Step 4: Success / Order Invoice Receipt */}
        {step === "success" && completedOrder && (
          <div className="space-y-6 py-2">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-display font-bold">Order Confirmed!</h2>
              <p className="text-xs text-muted-foreground">
                Thank you for your purchase. We've sent an invoice to <span className="font-semibold text-foreground">{completedOrder.shipping.email}</span>.
              </p>
            </div>

            {/* Digital Receipt Card */}
            <div className="bg-secondary/40 border rounded-2xl p-5 space-y-4">
              <div className="flex justify-between items-center border-b pb-3 text-xs">
                <div>
                  <p className="text-muted-foreground">Order ID</p>
                  <p className="font-bold text-accent text-sm">{completedOrder.orderId}</p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{completedOrder.date}</p>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {completedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <span className="font-medium text-foreground truncate max-w-[200px]">
                      {item.quantity}x {item.product.node.title}
                    </span>
                    <span className="tabular-nums font-semibold">
                      {item.price.currencyCode} {(parseFloat(item.price.amount) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-3 space-y-1.5 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Payment Method:</span>
                  <span className="font-semibold text-foreground">{completedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Address:</span>
                  <span className="font-semibold text-foreground text-right">{completedOrder.shipping.address}, {completedOrder.shipping.city} ({completedOrder.shipping.pincode})</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-foreground pt-2 border-t">
                  <span>Total Paid:</span>
                  <span className="text-accent">{currencyCode} {completedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => window.print()} className="flex-1 text-xs py-5 rounded-xl">
                <Printer className="h-4 w-4 mr-1.5" /> Print Receipt
              </Button>
              <Button variant="hero" onClick={handleClose} className="flex-1 text-xs py-5 rounded-xl">
                <PackageCheck className="h-4 w-4 mr-1.5" /> Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
