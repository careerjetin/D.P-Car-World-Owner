import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, PhoneCall, Volume2, VolumeX } from "lucide-react";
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
import siteContent from "./data/siteContent";
import useActiveSection from "./hooks/useActiveSection";

const filters = ["All", "Hatchback", "SUV", "Sedan", "EV"];

const App = () => {
  const [filter, setFilter] = useState("All");
  const [faqOpen, setFaqOpen] = useState(0);
  const [toast, setToast] = useState(null);
  const [mutedMap, setMutedMap] = useState({ 0: true, 1: true, 2: true });
  const reduceMotion = useReducedMotion();

  const ids = ["home", "benefits", "vehicles", "how-it-works", "faq", "contact"];
  const activeSection = useActiveSection(ids);

  const filteredVehicles = useMemo(() => {
    if (filter === "All") return siteContent.vehicles;
    return siteContent.vehicles.filter((vehicle) => vehicle.type === filter);
  }, [filter]);

  const setToastWithDismiss = (nextToast) => {
    setToast(nextToast);
    setTimeout(() => setToast(null), 3000);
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
                <p className="mt-1 text-sm text-white/75">{item.label}</p>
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
                  className={`rounded-full px-4 py-2 text-sm transition ${filter === item ? "bg-primary text-black" : "bg-white/5 text-white/80 hover:bg-primary/20"}`}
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
                  className="group overflow-hidden rounded-[24px] border border-white/10 bg-card/60"
                >
                  <div className="relative overflow-hidden">
                    <img src={vehicle.image} alt={vehicle.name} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-black">{vehicle.price}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white">{vehicle.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-orange-100">
                      <span className="rounded-full border border-primary/40 px-2 py-1">5 Year Plan</span>
                      <span className="rounded-full border border-primary/40 px-2 py-1">Free Insurance</span>
                      <span className="rounded-full border border-primary/40 px-2 py-1">Brand New</span>
                    </div>
                    <a href="#contact" className="btn-secondary mt-4 inline-block">Book Now</a>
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
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {siteContent.media.videos.map((video, idx) => (
                <div key={video} className="glass overflow-hidden rounded-[22px] p-3">
                  <video
                    className="h-80 w-full rounded-xl object-cover"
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
              <p className="text-white/80">{siteContent.contact.address}</p>
              <p className="text-white/80">Phone: {siteContent.contact.phones.join(" / ")}</p>
              <p className="text-white/80">Email: {siteContent.contact.email}</p>
              <p className="text-sm text-primary">{siteContent.contact.delivery}</p>
              <img src="/assets/images/creative-3.jpeg" alt="DP Car World contact" loading="lazy" className="w-full rounded-[22px] border border-white/10 object-cover" />
            </div>
            <ContactForm vehicles={siteContent.vehicles} onToast={setToastWithDismiss} />
          </div>
        </section>
      </main>

      <a
        href={`https://wa.me/91${siteContent.contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-5 z-40 rounded-full bg-success p-3 text-black shadow-lg transition hover:-translate-y-1"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
      </a>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-base/95 p-2 md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <a href={`tel:${siteContent.contact.phones[0]}`} className="btn-secondary flex-1 py-2 text-center text-xs">Call Now</a>
          <a href={`https://wa.me/91${siteContent.contact.whatsapp}`} target="_blank" rel="noreferrer" className="btn-secondary flex-1 py-2 text-center text-xs">WhatsApp</a>
          <a href="#contact" className="btn-primary flex-1 py-2 text-center text-xs">Book Car</a>
        </div>
      </div>

      <Footer />
      <Toast toast={toast} />
    </>
  );
};

export default App;
