import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCartStore } from "../hooks/useCartStore";
import { useCatalog } from "../hooks/useCatalog";
import { cartTotal } from "../features/cart/cartState";
import { productPrice } from "../shared/pricing";

export default function CartPreview() {
  const lines = useCartStore((state) => state.lines);
  const { state } = useCatalog();
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const formattedCount = count.toLocaleString("fa-IR");

  function close() {
    setOpen(false);
    setPinned(false);
  }

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) {
        setOpen(false);
        setPinned(false);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <div className="cart-preview" ref={container}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(true); }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !pinned && !container.current?.contains(document.activeElement)) setOpen(false);
      }}
      onFocus={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(true); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) { close(); trigger.current?.focus(); }
      }}>
      <button ref={trigger} type="button" className="cart" title="سبد خرید"
        aria-label={`سبد خرید، ${formattedCount} مورد`}
        aria-expanded={open} aria-controls={open ? "cart-preview-panel" : undefined}
        onClick={() => { if (pinned) close(); else { setPinned(true); setOpen(true); } }}>
        <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M2 3h3l2.4 12h11.8l2-8H6" />
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="18" cy="20" r="1.5" />
        </svg>
        <span className="btn-text" aria-hidden="true">سبد خرید</span>
        <span className="cart-count" aria-hidden="true">{formattedCount}</span>
      </button>
      {open && <div className="cart-preview-position">
        <section id="cart-preview-panel" className="cart-preview-panel" aria-label="خلاصه سبد خرید">
          <h2>سبد خرید</h2>
          {lines.length === 0 ? <p>سبد خرید شما خالی است.</p> : state.status !== "success" ? (
            <p role="status">{state.status === "loading" ? "در حال بارگذاری..." : "اطلاعات محصولات در دسترس نیست."}</p>
          ) : <>
            <ul>{lines.slice(0, 4).map((line) => {
              const product = state.products.find((item) => item.id === line.productId);
              return <li key={line.productId}>
                <span>{product?.name ?? "محصول ناموجود"} × {line.quantity.toLocaleString("fa-IR")}</span>
                {product && <strong>{(productPrice(product, state.offers) * line.quantity).toLocaleString("fa-IR")} تومان</strong>}
              </li>;
            })}</ul>
            <p className="cart-preview-total">جمع {cartTotal(lines, state.products, state.offers).toLocaleString("fa-IR")} تومان</p>
          </>}
          <Link to="/cart" className="cart-preview-link" onClick={close}>مشاهده سبد خرید</Link>
        </section>
      </div>}
    </div>
  );
}
