"use client";

import { Check } from "lucide-react";
import Portal from "./Portal";
import { useStore } from "./StoreProvider";

export default function Toast() {
  const {
    toast,
    sidePanel,
    searchOpen,
    menuOpen,
    quickViewProduct,
    infoKey,
    openCart,
    openWishlist,
  } = useStore();

  if (!toast) return null;

  const hiddenByOverlay =
    sidePanel !== null ||
    searchOpen ||
    menuOpen ||
    quickViewProduct !== null ||
    infoKey !== null;

  if (hiddenByOverlay) return null;

  const handleAction = () => {
    if (toast.action === "cart") {
      openCart();
    } else if (toast.action === "wishlist") {
      openWishlist();
    }
  };

  return (
    <Portal>
      <div className="toast" role="status" aria-live="polite" key={toast.id}>
        <span className="toastIcon" aria-hidden="true">
          <Check size={14} strokeWidth={2.1} />
        </span>
        <p className="toastMessage">{toast.message}</p>
        {toast.action ? (
          <button type="button" className="toastAction" onClick={handleAction}>
            {toast.action === "cart" ? "Vezi coșul" : "Vezi favoritele"}
          </button>
        ) : null}
      </div>
    </Portal>
  );
}
