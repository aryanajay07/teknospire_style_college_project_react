import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Container from "./Container.jsx";
import { nav } from "../data/content.js";

function MenuGroup({ title, items }) {
  return (
    <div className="hidden lg:flex items-center gap-2 text-sm text-neutral-700">
      <span className="font-semibold text-neutral-900">{title}</span>
      <span className="text-neutral-400">•</span>
      <span className="truncate max-w-[800px]">{items.join(" • ")}</span>
    </div>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScheduleClick = () => {
    const bookingUrl = import.meta.env.VITE_BOOKING_URL;
    if (bookingUrl) {
      window.open(bookingUrl, "_blank");
    } else {
      navigate("/schedule");
    }
  };

  const handleNavClick = (to) => {
    if (location.pathname === "/" && to.startsWith("#")) {
      const element = document.getElementById(to.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(to);
    }
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium hover:underline transition-all duration-200 ${isActive ? "underline" : ""}`;

  return (
    <header className={`border-b bg-white/90 backdrop-blur transition-shadow ${scrolled ? "shadow-md" : ""}`}>
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg border grid place-items-center font-black">
            T
          </div>
          <div className="leading-tight">
            <div className="font-bold">Tecnospire</div>
            <div className="text-xs text-neutral-600">IT Solutions</div>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className={linkClass({ isActive: location.pathname === "/" })}>Home</Link>
          <Link to="/about" className={linkClass({ isActive: location.pathname === "/about" })}>About</Link>
          <Link to="/services" className={linkClass({ isActive: location.pathname === "/services" })}>Services</Link>
          <Link to="/portfolio" className={linkClass({ isActive: location.pathname === "/portfolio" })}>Portfolio</Link>
          <Link to="/blogs" className={linkClass({ isActive: location.pathname === "/blogs" })}>Blogs</Link>
          <Link to="/contact" className={linkClass({ isActive: location.pathname === "/contact" })}>Contact</Link>
          <button onClick={handleScheduleClick} className="text-sm font-medium hover:bg-gray-800 transition-colors bg-black text-white px-4 py-2 rounded-md focus:ring-2 focus:ring-black focus:ring-offset-2">Schedule a Meeting</button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </Container>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <Container className="py-4">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className={linkClass({ isActive: location.pathname === "/" })} onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/about" className={linkClass({ isActive: location.pathname === "/about" })} onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link to="/services" className={linkClass({ isActive: location.pathname === "/services" })} onClick={() => setMobileMenuOpen(false)}>Services</Link>
              <Link to="/portfolio" className={linkClass({ isActive: location.pathname === "/portfolio" })} onClick={() => setMobileMenuOpen(false)}>Portfolio</Link>
              <Link to="/blogs" className={linkClass({ isActive: location.pathname === "/blogs" })} onClick={() => setMobileMenuOpen(false)}>Blogs</Link>
              <Link to="/contact" className={linkClass({ isActive: location.pathname === "/contact" })} onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              <button onClick={() => { handleScheduleClick(); setMobileMenuOpen(false); }} className="text-sm font-medium bg-black text-white px-4 py-2 rounded-md text-left">Schedule a Meeting</button>
            </nav>
          </Container>
        </div>
      )}

      <Container className="pb-4">
        <MenuGroup title="Our Services" items={nav.services} />
      </Container>
    </header>
  );
}
