import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Instagram, PhoneCall, Volume2, VolumeX } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CTA from "./components/CTA";
import FAQAccordion from "./components/FAQAccordion";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import ServicesSection from "./components/sections/ServicesSection";
import AboutSection from "./components/sections/AboutSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import WhatsAppIcon from "./components/WhatsAppIcon";
import siteContent from "./data/siteContent";
import useActiveSection from "./hooks/useActiveSection";
import { buildLeadMessage, buildMailToUrl, buildWhatsAppUrl } from "./utils/contactLinks";

const filters = ["All", "Hatchback", "SUV", "Sedan", "EV"];

const App = () => {
  const [filter, setFilter] = useState("All");
  const [faqOpen, setFaqOpen] = useState(0);
  const [toast, setToast] = useState(null);
  const [mutedMap, setMutedMap] = useState({ 0: true, 1: true, 2: true });
  const reduceMotion = useReducedMotion();

  const ids = ["home", "benefits", "about", "vehicles", "how-it-works", "faq", "contact"];
  const activeSection = useActiveSection(ids);

  const filteredVehicles = useMemo(() => {
    if (filter === "All") return siteContent.vehicles;
    return siteContent.vehicles.filter((vehicle) => vehicle.type === filter);
  }, [filter]);

  const setToastWithDismiss = (nextToast) => {
    setToast(nextToast);
    setTimeout(() => setToast(null), 3000);
  };

  const handleVehicleBookNow = (vehicle) => {
    const message = buildLeadMessage({
      source: "Vehicle Card",
      vehicleName: vehicle.name,
      vehiclePrice: vehicle.price,
    });

    const whatsappUrl = buildWhatsAppUrl(siteContent.contact.whatsapp, message);
    const mailtoUrl = buildMailToUrl(
      siteContent.contact.email,
      `Vehicle Inquiry - ${vehicle.name}`,
      message
    );

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    window.location.href = mailtoUrl;
  };

  return (
    <>
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <section className="py-10">
          <div className="section-wrap grid gap-4 md:grid-cols-4">
            {siteContent.stats.map((item, idx) => (
              <motion.article
                key={item.label}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.06 }}
                className="glass rounded-[22px] p-5 text-center"
              >
                <p className="text-3xl font-bold text-primary">{item.value}{item.suffix}</p>
                <p className="mt-1 text-sm text-white/95">{item.label}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <ServicesSection />
        <AboutSection />

        <section id="vehicles" className="py-16">
          <div className="section-wrap">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Featured Vehicles</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-4 py-2 text-sm transition ${filter === item ? "bg-primary text-black" : "bg-white/5 text-white/95 hover:bg-primary/20"}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVehicles.map((vehicle, idx) => (
                <motion.article
                  key={`${vehicle.name}-${idx}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  className="group overflow-hidden rounded-[24px] border border-white/25 bg-card/70 shadow-lg shadow-slate-900/20"
                >
                  <div className="relative overflow-hidden bg-gradient-to-br from-white/20 via-slate-100/10 to-slate-900/20">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      loading="lazy"
                      className="h-56 w-full object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-900 shadow">
                      {vehicle.price}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white">{vehicle.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-accent">Starting at {vehicle.price}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-orange-50">
                      <span className="rounded-full border border-primary/40 px-2 py-1">5 Year Plan</span>
                      <span className="rounded-full border border-primary/40 px-2 py-1">Free Insurance</span>
                      <span className="rounded-full border border-primary/40 px-2 py-1">Brand New</span>
                    </div>
                    <button type="button" onClick={() => handleVehicleBookNow(vehicle)} className="btn-secondary mt-4 inline-block">
                      Book Now
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-16">
          <div className="section-wrap">
            <h2 className="text-3xl font-bold text-white md:text-4xl">How It Works</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {siteContent.process.map((step, idx) => (
                <div key={step} className="glass rounded-[20px] p-4">
                  <p className="text-xs text-primary">Step {idx + 1}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="section-wrap">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Video Showcase</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {siteContent.media.videos.map((video, idx) => (
                <div key={video} className="glass rounded-[22px] p-4">
                  <video
                    className="h-[24rem] w-full rounded-xl bg-black/25 object-contain md:h-[28rem] lg:h-[32rem]"
                    src={video}
                    autoPlay
                    muted={mutedMap[idx]}
                    loop
                    playsInline
                    controls={false}
                  />
                  <button
                    type="button"
                    onClick={() => setMutedMap((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className="btn-secondary mt-3 inline-flex items-center gap-2"
                  >
                    {mutedMap[idx] ? <><Volume2 size={16} /> Unmute</> : <><VolumeX size={16} /> Mute</>}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TestimonialsSection />
        <CTA />

        <section id="faq" className="py-16">
          <div className="section-wrap">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Frequently Asked Questions</h2>
            <div className="mt-6">
              <FAQAccordion faqs={siteContent.faqs} openIndex={faqOpen} setOpenIndex={setFaqOpen} />
            </div>
          </div>
        </section>

        <section id="contact" className="py-16">
          <div className="section-wrap grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-white md:text-4xl">Contact DP Car World</h2>
              <p className="text-white/95">{siteContent.contact.address}</p>
              <p className="text-white/95">Phone: {siteContent.contact.phones.join(" / ")}</p>
              <p className="text-white/95">Email: {siteContent.contact.email}</p>
              <p className="text-sm text-primary">{siteContent.contact.delivery}</p>
              <ul className="space-y-2 text-sm text-white/95">
                {siteContent.offers.map((offer) => (
                  <li key={offer} className="rounded-lg border border-white/20 bg-white/10 px-3 py-2">{offer}</li>
                ))}
              </ul>
              <img src="/assets/images/creative-3.jpeg" alt="DP Car World contact" loading="lazy" className="w-full rounded-[22px] border border-white/10 object-cover" />
            </div>
            <ContactForm vehicles={siteContent.vehicles} contact={siteContent.contact} onToast={setToastWithDismiss} />
          </div>
        </section>
      </main>

      <a
        href={siteContent.contact.instagram}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-44 right-5 z-40 inline-flex h-14 w-14 items-center justify-center overflow-visible rounded-full bg-gradient-to-br from-pink-500 via-fuchsia-500 to-orange-400 text-white shadow-lg shadow-pink-500/50 transition hover:-translate-y-1"
        aria-label="Open Instagram"
      >
        <span className="ring-soft pointer-events-none absolute -inset-2 rounded-full border-2 border-pink-300/70" />
        <Instagram size={24} className="relative z-10" />
      </a>

      <a
        href={`https://wa.me/91${siteContent.contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-5 z-40 inline-flex h-14 w-14 items-center justify-center overflow-visible rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/50 transition hover:-translate-y-1 hover:bg-[#1EBE5D]"
        aria-label="Chat on WhatsApp"
      >
        <span className="ring-soft pointer-events-none absolute -inset-2 rounded-full border-2 border-[#6EE7A6]/80" />
        <WhatsAppIcon size={24} className="relative z-10" />
      </a>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-base/95 p-2 md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <a href={`tel:${siteContent.contact.phones[0]}`} className="btn-secondary flex-1 py-2 text-center text-xs">Call Now</a>
          <a href={`https://wa.me/91${siteContent.contact.whatsapp}`} target="_blank" rel="noreferrer" className="btn-whatsapp flex-1 py-2 text-center text-xs">WhatsApp</a>
          <a href="#contact" className="btn-primary flex-1 py-2 text-center text-xs">Book Car</a>
        </div>
      </div>

      <Footer />
      <Toast toast={toast} />
    </>
  );
};

export default App;
