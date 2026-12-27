import { useEffect, useRef, useState } from "react";
import Logo from "../assets/logo.jpg";
import { links } from "./links";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onEscape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    function outside(e) {
      if (!header.current?.contains(e.target)) setOpen(false);
    }
    const desktop = matchMedia("(min-width: 961px)");
    function reset() { setOpen(false); }
    desktop.addEventListener("change", reset);
    document.addEventListener("keydown", onEscape);
    document.addEventListener("focusin", outside);
    document.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", reset);
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header ref={header} id="top">
      <a href="#main" onClick={() => setOpen(false)} className="brand">
        <img src={Logo} alt="Wick ’n Ore home" />
      </a>
      <button className="toggle" ref={toggle} aria-controls="nav" aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path d={open ? "M4 4L20 20M20 4L4 20" : "M2 6H22M2 12H22M2 18H22"} stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <nav id="nav" aria-label="Restaurant" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <a href={links.menu}>Menu</a>
        <a href={links.drinks}>Drinks</a>
        <a href={links.carryout}>Carryout</a>
        <a href={links.rewards}>Rewards</a>
        <a href={links.gifts}>Gift cards</a>
        <a href="#visit">Visit</a>
      </nav>
      <a href="#visit" className="button book" onClick={() => setOpen(false)}>Reservations</a>
    </header>
  );
}
