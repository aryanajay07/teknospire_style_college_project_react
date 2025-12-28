import { Outlet } from "react-router-dom";
import InfoBar from "./InfoBar.jsx";
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";
import BackToTop from "./BackToTop.jsx";

export default function Layout() {
  return (
    <div className="min-h-screen text-neutral-900">
      <header className="sticky top-0 z-50">
        <InfoBar />
        <Nav />
      </header>
      <Outlet />
      <Footer />
      <BackToTop />
    </div>
  );
}
