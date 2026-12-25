import { Link, useNavigate } from "@tanstack/react-router";
import ThemeToggle from "./ThemeToggle";
import SearchForm from "./SearchForm";
import CartPreview from "./CartPreview";
const LINKS = [
  { label: "دسته‌بندی‌ها", hash: "categories" },
  { label: "پیشنهاد ویژه", hash: "offers" },
  { label: "محصولات", hash: "all" },
  { label: "تماس با ما", hash: "contact" },
];

export default function Header() {
  const navigate = useNavigate();
  return (
    <>
      <a href="#main-content" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
      }}>پرش به محتوای اصلی</a>
      <header>
        <div className="info-nav">🎁 با خرید ۲ محصول یکی هدیه بگیر 🎁</div>
        <div className="logo-container">
          <Link to="/" className="logo">
            <svg viewBox="0 0 100 70" className="logo-mark" aria-hidden="true">
              <circle cx="66" cy="20" r="14" className="sun" />
              <polygon points="2,66 38,14 74,66" className="mountain-back" />
              <polygon points="30,66 62,22 98,66" className="mountain-front" />
            </svg>
            <span className="logo-words">
              <strong className="logo-text">HERMAN SHOP</strong>
              <span className="logo-sub">GEAR FOR A WILDER LIFE</span>
            </span>
          </Link>
          <SearchForm />
          <div className="header-actions">
            <ThemeToggle />
            <CartPreview />
            <Link to="/checkout" className="header-checkout" aria-label="تسویه حساب" title="تسویه حساب">
              <svg className="header-checkout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
                <path d="M9 8h6m-6 4h6" />
              </svg>
              <span className="header-checkout-label">تسویه حساب</span>
            </Link>
          </div>
        </div>
        <nav className="main-nav" aria-label="منوی اصلی">
          {LINKS.map((link) => <Link key={link.hash} to="/" onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            void navigate({ to: "/" }).then(() => {
              window.requestAnimationFrame(() => document.getElementById(link.hash)?.scrollIntoView({ behavior: "smooth" }));
            });
          }}>{link.label}</Link>)}
        </nav>
      </header>
    </>
  );
}
