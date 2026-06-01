import { PhoneCall } from "lucide-react";
import siteContent from "../data/siteContent";

const Navbar = ({ activeSection }) => {
  const { brand, nav, contact } = siteContent;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-base/70 backdrop-blur-xl">
      <div className="section-wrap flex items-center justify-between gap-3 py-3">
        <a href="#home" className="flex items-center gap-2">
          <img src={brand.logo} alt="DP Car World logo" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
          <div>
            <p className="text-sm font-bold tracking-wide text-white">{brand.name}</p>
            <p className="text-[11px] text-orange-200/80">{brand.tagline}</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative pb-1 text-sm transition after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition ${
                activeSection === item.id ? "text-primary after:scale-x-100" : "text-white/80 hover:text-white hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href={`tel:${contact.phones[0]}`} className="btn-primary inline-flex items-center gap-2">
          <PhoneCall size={16} />
          Call Now
        </a>
      </div>
    </header>
  );
};

export default Navbar;
