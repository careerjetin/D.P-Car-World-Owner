import { useEffect, useState } from "react";
import { Instagram, Menu, PhoneCall, X } from "lucide-react";
import siteContent from "../data/siteContent";
import WhatsAppIcon from "./WhatsAppIcon";

const Navbar = ({ activeSection }) => {
  const { brand, nav, contact } = siteContent;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-base/70 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-wrap flex items-center justify-between gap-3 py-3">
        <a href="#home" className="flex items-center gap-2">
          <img src={brand.logo} alt="DP Car World logo" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
          <div>
            <p className="text-sm font-bold tracking-wide text-white">{brand.name}</p>
            <p className="text-[11px] text-orange-100">{brand.tagline}</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative pb-1 text-sm transition after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition ${
                activeSection === item.id ? "text-primary after:scale-x-100" : "text-white/95 hover:text-white hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={contact.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-300/60 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-orange-400 text-white shadow-md shadow-pink-500/40 transition hover:-translate-y-0.5"
            aria-label="Instagram"
          >
            <Instagram size={16} />
          </a>
          <a href={`https://wa.me/91${contact.whatsapp}`} target="_blank" rel="noreferrer" className="btn-whatsapp inline-flex items-center gap-2">
            <WhatsAppIcon size={16} />
            WhatsApp
          </a>
          <a href={`tel:${contact.phones[0]}`} className="btn-primary inline-flex items-center gap-2">
            <PhoneCall size={16} />
            Call Now
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 p-2 text-white md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-base/95 px-4 pb-4 pt-3 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-2 text-sm ${
                  activeSection === item.id ? "bg-primary text-black" : "text-white/95 hover:bg-white/10"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
