import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import siteContent from "../data/siteContent";

const Footer = () => {
  const { brand, nav, contact } = siteContent;
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-wrap grid gap-6 md:grid-cols-4">
        <div>
          <img src={brand.logo} alt="logo" className="h-14 w-14 rounded-full object-cover" loading="lazy" />
          <p className="mt-3 text-sm text-white/90">{brand.tagline}</p>
        </div>
        <div>
          <p className="font-semibold text-white">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-white/90">
            {nav.map((item) => <li key={item.id}><a href={`#${item.id}`} className="hover:text-primary">{item.label}</a></li>)}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/90">
            <li className="flex items-start gap-2"><Phone size={14} className="mt-1 text-primary" />{contact.phones.join(" / ")}</li>
            <li className="flex items-start gap-2"><Mail size={14} className="mt-1 text-primary" />{contact.email}</li>
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-1 text-primary" />{contact.address}</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Social</p>
          <a href={contact.instagram} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-white/90 hover:text-primary"><Instagram size={14} /> Connect with us</a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-white/85">© {new Date().getFullYear()} DP Car World. All rights reserved.</p>
    </footer>
  );
};

export default Footer;

