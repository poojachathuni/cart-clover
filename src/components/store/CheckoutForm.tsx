import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CreditCard, LoaderCircle, LockKeyhole } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/store/StoreProvider";
import { checkoutSchema, type CheckoutFormValues } from "@/store/schemas";

type CheckoutField = keyof CheckoutFormValues;

const initialValues: CheckoutFormValues = {
  fullName: "",
  email: "",
  address: "",
  cardNumber: "",
};

export function CheckoutForm() {
  const navigate = useNavigate();
  const { placeOrder, state } = useStore();
  const [values, setValues] = useState<CheckoutFormValues>({ ...initialValues, email: state.lastEmail });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<CheckoutField, string>>>({});
  const [paymentError, setPaymentError] = useState("");
  const [processing, setProcessing] = useState(false);

  const updateField = (field: CheckoutField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setPaymentError("");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (processing) return;
    const result = checkoutSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Partial<Record<CheckoutField, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in initialValues) {
          const typedField = field as CheckoutField;
          if (!nextErrors[typedField]) nextErrors[typedField] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setPaymentError("");
    setProcessing(true);
    await new Promise((resolve) => window.setTimeout(resolve, 1500));

    const digits = result.data.cardNumber.replaceAll(" ", "");
    if (digits.endsWith("0002")) {
      const message = "Payment declined. Your cart is safe—please try another card.";
      setPaymentError(message);
      toast.error("Payment declined", { description: "Your cart has not been changed." });
      setProcessing(false);
      return;
    }

    const order = placeOrder({
      fullName: result.data.fullName,
      email: result.data.email,
      address: result.data.address,
    });
    setProcessing(false);
    if (!order) {
      setPaymentError("We couldn't complete this order. Please review your cart and try again.");
      return;
    }

    await navigate({ to: "/orders/$orderId", params: { orderId: order.id } });
  }

  return (
    <form className="checkout-form" noValidate onSubmit={handleSubmit}>
      <div className="form-panel">
        <h2 className="form-section-title">Your details</h2>
        <div className="form-fields">
          <div className="form-field">
            <Label className="form-label" htmlFor="full-name">Full name</Label>
            <Input autoComplete="name" className="form-input" id="full-name" maxLength={100} onChange={(event) => updateField("fullName", event.target.value)} value={values.fullName} />
            {fieldErrors.fullName && <p className="field-error" id="full-name-error">{fieldErrors.fullName}</p>}
          </div>
          <div className="form-field">
            <Label className="form-label" htmlFor="checkout-email">Email</Label>
            <Input autoComplete="email" className="form-input" id="checkout-email" maxLength={255} onChange={(event) => updateField("email", event.target.value)} type="email" value={values.email} />
            {fieldErrors.email && <p className="field-error" id="checkout-email-error">{fieldErrors.email}</p>}
          </div>
          <div className="form-field">
            <Label className="form-label" htmlFor="shipping-address">Shipping address</Label>
            <textarea
              autoComplete="street-address"
              className="form-input form-textarea flex w-full rounded-md border border-input px-3 py-2 text-sm shadow-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
              id="shipping-address"
              maxLength={300}
              onChange={(event) => updateField("address", event.target.value)}
              value={values.address}
            />
            {fieldErrors.address && <p className="field-error" id="shipping-address-error">{fieldErrors.address}</p>}
          </div>
        </div>
      </div>

      <div className="form-panel">
        <div className="flex items-center justify-between gap-3">
          <h2 className="form-section-title mb-0">Payment</h2>
          <span aria-label="Simulated secure payment" className="inline-flex items-center gap-1 text-xs text-muted-foreground"><LockKeyhole aria-hidden="true" className="size-3.5" /> Secure demo</span>
        </div>
        <div className="form-field mt-4">
          <Label className="form-label" htmlFor="card-number">Card number</Label>
          <div className="relative">
            <CreditCard aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoComplete="cc-number"
              className="form-input pl-9"
              id="card-number"
              inputMode="numeric"
              maxLength={23}
              onChange={(event) => updateField("cardNumber", event.target.value)}
              placeholder="0000 0000 0000 0000"
              value={values.cardNumber}
            />
          </div>
          {fieldErrors.cardNumber && <p className="field-error" id="card-number-error">{fieldErrors.cardNumber}</p>}
          <p className="form-hint">Use 4242 4242 4242 4242 to approve. Card numbers ending in 0002 are declined.</p>
        </div>
      </div>

      {paymentError && <p aria-live="assertive" className="form-error-banner" role="alert">{paymentError}</p>}
      <Button className="payment-submit" disabled={processing} type="submit">
        {processing ? (
          <span className="loading-label"><LoaderCircle aria-hidden="true" className="loading-spinner size-4" /> Processing payment…</span>
        ) : (
          `Pay ${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
            state.cart.size > 0
              ? Array.from(state.cart.values()).reduce((sum, line) => {
                  const product = state.cart.get(line.productId);
                  if (!product) return sum;
                  const catalogProduct = state.cart.size > 0 ? undefined : undefined;
                  return sum + (catalogProduct ? 0 : 0);
                }, 0)
              : 0,
          )}`
        )}
      </Button>
    </form>
  );
}