"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import Portal from "./Portal";
import { useStore } from "./StoreProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { formatPrice, getProduct, getUnitPrice } from "@/lib/products";

type Step = "cart" | "checkout" | "success";

interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

interface OrderSummary {
  number: string;
  total: number;
  email: string;
  name: string;
}

const EMPTY_FORM: CheckoutForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD_ORDER: (keyof CheckoutForm)[] = ["name", "email", "phone", "address", "city"];
const SHIPPING_FEE = 90;

function validateCheckout(form: CheckoutForm): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (form.name.trim().length < 3) {
    errors.name = "Introdu numele și prenumele.";
  }
  if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = "Introdu o adresă de e-mail validă.";
  }
  const digits = form.phone.replace(/\D/g, "");
  if (digits.length < 8) {
    errors.phone = "Introdu un număr de telefon valid (minim 8 cifre).";
  }
  if (form.address.trim().length < 6) {
    errors.address = "Introdu adresa completă: stradă, număr, apartament.";
  }
  if (form.city.trim().length < 2) {
    errors.city = "Introdu orașul sau localitatea.";
  }
  return errors;
}

export default function CartDrawer() {
  const {
    sidePanel,
    closeSidePanel,
    cart,
    cartCount,
    subtotal,
    freeShippingThreshold,
    updateQty,
    removeFromCart,
    clearCart,
    openQuickView,
    goToCategory,
  } = useStore();

  const active = sidePanel === "cart";
  const panelRef = useRef<HTMLElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [formError, setFormError] = useState("");
  const [order, setOrder] = useState<OrderSummary | null>(null);

  useFocusTrap(active, panelRef, closeSidePanel);

  // Resetăm fluxul intern după ce drawer-ul se închide.
  useEffect(() => {
    if (active) return;
    const timer = window.setTimeout(() => {
      setStep("cart");
      setForm(EMPTY_FORM);
      setErrors({});
      setFormError("");
      setOrder(null);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [active]);

  // Mutăm focusul pe pasul curent când schimbăm ecranul.
  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => {
      if (step === "checkout") {
        document.getElementById("checkout-name")?.focus();
      } else if (step === "success") {
        successRef.current?.focus();
      } else {
        panelRef.current
          ?.querySelector<HTMLElement>("[data-drawer-close]")
          ?.focus();
      }
    }, 90);
    return () => window.clearTimeout(timer);
  }, [step, active]);

  if (!active) return null;

  const shipping = subtotal >= freeShippingThreshold ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleFieldChange = (field: keyof CheckoutForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
    if (formError) setFormError("");
  };

  const handleCheckoutSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateCheckout(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormError("Verifică câmpurile marcate și încearcă din nou.");
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        document.getElementById(`checkout-${firstInvalid}`)?.focus();
      }
      return;
    }

    const number = `ALT-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    setOrder({
      number,
      total,
      email: form.email.trim(),
      name: form.name.trim(),
    });
    setForm(EMPTY_FORM);
    setErrors({});
    setFormError("");
    clearCart();
    setStep("success");
  };

  return (
    <Portal>
      <div className="overlayRoot">
        <button
          type="button"
          className="scrim"
          aria-label="Închide coșul"
          tabIndex={-1}
          onClick={closeSidePanel}
        />

        <aside
          ref={panelRef}
          className="drawer drawerRight cartDrawer"
          role="dialog"
          aria-modal="true"
          aria-label="Coșul tău"
          tabIndex={-1}
        >
          <header className="drawerHeader">
            {step === "checkout" ? (
              <div className="drawerHeaderLeft">
                <button
                  type="button"
                  className="iconButton drawerBack"
                  aria-label="Înapoi la coș"
                  onClick={() => setStep("cart")}
                >
                  <ArrowLeft size={20} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <h2 className="drawerTitle">Finalizare</h2>
              </div>
            ) : step === "success" ? (
              <h2 className="drawerTitle">Comandă confirmată</h2>
            ) : (
              <h2 className="drawerTitle">
                Coșul tău <span className="drawerCount">({cartCount})</span>
              </h2>
            )}

            <button
              type="button"
              className="iconButton"
              data-autofocus
              data-drawer-close
              aria-label="Închide coșul"
              onClick={closeSidePanel}
            >
              <X size={22} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </header>

          {step === "cart" && cart.length === 0 ? (
            <div className="cartEmpty">
              <span className="emptyIcon" aria-hidden="true">
                <ShoppingBag size={28} strokeWidth={1.35} />
              </span>
              <h3>Coșul tău este încă gol.</h3>
              <p>
                Descoperă cămășile cu altiță, rochiile și podoabele lucrate manual de meșterițele
                noastre.
              </p>
              <button
                type="button"
                className="btn btnPrimary"
                onClick={() => goToCategory("toate")}
              >
                Descoperă colecția
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {step === "cart" && cart.length > 0 ? (
            <>
              <div className="cartBody">
                <div className="shipProgress">
                  <div className="shipProgressText">
                    <Truck size={16} strokeWidth={1.6} aria-hidden="true" />
                    {remaining > 0 ? (
                      <span>
                        Mai ai <strong>{formatPrice(remaining)}</strong> până la transportul
                        gratuit.
                      </span>
                    ) : (
                      <span>
                        <strong>Transportul este din partea noastră.</strong> Comanda ta
                        beneficiază de livrare gratuită.
                      </span>
                    )}
                  </div>
                  <div
                    className="shipBar"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    aria-label="Progres spre transport gratuit"
                  >
                    <span style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <ul className="cartItems">
                  {cart.map((item) => {
                    const product = getProduct(item.productId);
                    if (!product) return null;
                    const unitPrice = getUnitPrice(product, item.size);

                    return (
                      <li className="cartItem" key={item.key}>
                        <button
                          type="button"
                          className="cartItemMedia"
                          onClick={() => openQuickView(product.id)}
                          aria-label={`Vezi ${product.name}`}
                        >
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="88px"
                            className="cartItemImage"
                            style={{ objectPosition: product.imagePosition ?? "center" }}
                          />
                        </button>

                        <div className="cartItemInfo">
                          <div className="cartItemTop">
                            <div>
                              <p className="cartItemCategory">{product.categoryLabel}</p>
                              <h3 className="cartItemName">{product.name}</h3>
                              <p className="cartItemMeta">
                                {product.sizeLabel}: <strong>{item.size}</strong>
                              </p>
                            </div>
                            <button
                              type="button"
                              className="cartRemove"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Elimină ${product.name} din coș`}
                            >
                              <X size={16} strokeWidth={1.7} aria-hidden="true" />
                            </button>
                          </div>

                          <div className="cartItemBottom">
                            <div
                              className="qtyStepper"
                              role="group"
                              aria-label={`Cantitate pentru ${product.name}`}
                            >
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, -1)}
                                disabled={item.qty <= 1}
                                aria-label="Scade cantitatea"
                              >
                                <Minus size={14} strokeWidth={1.7} aria-hidden="true" />
                              </button>
                              <span aria-live="polite">{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, 1)}
                                disabled={item.qty >= 10}
                                aria-label="Crește cantitatea"
                              >
                                <Plus size={14} strokeWidth={1.7} aria-hidden="true" />
                              </button>
                            </div>
                            <span className="cartItemPrice">
                              {formatPrice(unitPrice * item.qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <footer className="cartFooter">
                <div className="cartSubtotal">
                  <span>Subtotal</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
                <p className="cartNote">
                  Transportul se calculează la finalizare. Prețurile includ TVA.
                </p>
                <button
                  type="button"
                  className="btn btnPrimary cartCheckoutBtn"
                  onClick={() => setStep("checkout")}
                >
                  Finalizează comanda
                  <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cartContinue"
                  onClick={closeSidePanel}
                >
                  Continuă cumpărăturile
                </button>
              </footer>
            </>
          ) : null}

          {step === "checkout" && cart.length > 0 ? (
            <>
              <div className="cartBody checkoutBody">
                <form
                  id="checkout-form"
                  className="checkoutForm"
                  onSubmit={handleCheckoutSubmit}
                  noValidate
                >
                  <p className="checkoutIntro">
                    Completează datele de livrare. Te contactăm telefonic pentru confirmarea
                    comenzii.
                  </p>

                  <div className="formGrid">
                    <div className={`field fieldFull${errors.name ? " hasError" : ""}`}>
                      <label htmlFor="checkout-name">Nume și prenume</label>
                      <input
                        id="checkout-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Ex.: Maria Popescu"
                        value={form.name}
                        onChange={(event) => handleFieldChange("name", event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "checkout-name-error" : undefined}
                      />
                      {errors.name ? (
                        <p id="checkout-name-error" className="fieldError">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className={`field${errors.email ? " hasError" : ""}`}>
                      <label htmlFor="checkout-email">E-mail</label>
                      <input
                        id="checkout-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="nume@exemplu.md"
                        value={form.email}
                        onChange={(event) => handleFieldChange("email", event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "checkout-email-error" : undefined}
                      />
                      {errors.email ? (
                        <p id="checkout-email-error" className="fieldError">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div className={`field${errors.phone ? " hasError" : ""}`}>
                      <label htmlFor="checkout-phone">Telefon</label>
                      <input
                        id="checkout-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+373 60 000 000"
                        value={form.phone}
                        onChange={(event) => handleFieldChange("phone", event.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
                      />
                      {errors.phone ? (
                        <p id="checkout-phone-error" className="fieldError">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div className={`field fieldFull${errors.address ? " hasError" : ""}`}>
                      <label htmlFor="checkout-address">Adresă de livrare</label>
                      <input
                        id="checkout-address"
                        name="address"
                        type="text"
                        autoComplete="street-address"
                        placeholder="Stradă, număr, apartament"
                        value={form.address}
                        onChange={(event) => handleFieldChange("address", event.target.value)}
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={errors.address ? "checkout-address-error" : undefined}
                      />
                      {errors.address ? (
                        <p id="checkout-address-error" className="fieldError">
                          {errors.address}
                        </p>
                      ) : null}
                    </div>

                    <div className={`field fieldFull${errors.city ? " hasError" : ""}`}>
                      <label htmlFor="checkout-city">Oraș / Localitate</label>
                      <input
                        id="checkout-city"
                        name="city"
                        type="text"
                        autoComplete="address-level2"
                        placeholder="Ex.: Chișinău"
                        value={form.city}
                        onChange={(event) => handleFieldChange("city", event.target.value)}
                        aria-invalid={Boolean(errors.city)}
                        aria-describedby={errors.city ? "checkout-city-error" : undefined}
                      />
                      {errors.city ? (
                        <p id="checkout-city-error" className="fieldError">
                          {errors.city}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {formError ? (
                    <p className="formError checkoutFormError" role="alert">
                      {formError}
                    </p>
                  ) : null}

                  <div className="checkoutSummary" role="group" aria-label="Sumar comandă">
                    <div>
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div>
                      <span>Transport (Moldova)</span>
                      <span>{shipping === 0 ? "Gratuit" : formatPrice(shipping)}</span>
                    </div>
                    <div className="checkoutTotal">
                      <span>Total</span>
                      <strong>{formatPrice(total)}</strong>
                    </div>
                  </div>
                </form>
              </div>

              <footer className="cartFooter checkoutFooter">
                <p className="cartNote">
                  Plata se face online cu cardul sau la livrare, în funcție de confirmarea
                  telefonică. Datele tale rămân confidențiale.
                </p>
                <button
                  type="submit"
                  form="checkout-form"
                  className="btn btnPrimary cartCheckoutBtn"
                >
                  Trimite comanda
                  <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </footer>
            </>
          ) : null}

          {step === "checkout" && cart.length === 0 ? (
            <div className="cartEmpty">
              <h3>Coșul tău este gol.</h3>
              <p>Adaugă o piesă în coș pentru a putea finaliza comanda.</p>
              <button
                type="button"
                className="btn btnPrimary"
                onClick={() => setStep("cart")}
              >
                Vezi coșul
              </button>
            </div>
          ) : null}

          {step === "success" && order ? (
            <>
              <div className="cartBody cartSuccess" role="status">
                <span className="successIcon successIconLarge" aria-hidden="true">
                  <Check size={28} strokeWidth={1.9} />
                </span>
                <p className="eyebrow">Comandă înregistrată</p>
                <h3 className="cartSuccessTitle" ref={successRef} tabIndex={-1}>
                  Mulțumim, {order.name.split(" ")[0]}!
                </h3>
                <p>
                  Am înregistrat comanda <strong>#{order.number}</strong> în valoare de{" "}
                  <strong>{formatPrice(order.total)}</strong>. Am trimis confirmarea la{" "}
                  <strong>{order.email}</strong>.
                </p>
                <p className="cartSuccessNote">
                  Aceasta este o comandă demonstrativă: nu se va efectua nicio plată și niciun
                  colet nu va fi expediat.
                </p>
              </div>

              <footer className="cartFooter">
                <button
                  type="button"
                  className="btn btnPrimary cartCheckoutBtn"
                  onClick={() => {
                    clearCart();
                    closeSidePanel();
                  }}
                >
                  Continuă cumpărăturile
                  <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </footer>
            </>
          ) : null}
        </aside>
      </div>
    </Portal>
  );
}
