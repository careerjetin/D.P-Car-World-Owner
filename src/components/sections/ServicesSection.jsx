import { motion } from "framer-motion";
import ServiceCard from "../ServiceCard";
import siteContent from "../../data/siteContent";

const ServicesSection = () => (
  <section id="benefits" className="py-16">
    <div className="section-wrap">
      <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
        <p className="text-sm uppercase tracking-[0.2em] text-primary">Why Choose DP Car World</p>
        <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">Luxury Car Access, Fintech-Level Smartness</h2>
      </motion.div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {siteContent.services.map((service, idx) => (
          <ServiceCard key={service.title} service={service} index={idx} />
        ))}
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {siteContent.benefitPoints.map((point, idx) => (
          <motion.article
            key={point.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: idx * 0.04 }}
            className="group relative overflow-hidden rounded-[24px] border border-white/35 bg-gradient-to-br from-white/20 via-white/10 to-amber-200/10 p-5 shadow-lg shadow-slate-900/20"
          >
            <span className="inline-block rounded-full border border-primary/45 px-3 py-1 text-xs text-orange-50">
              {point.badge}
            </span>
            <h3 className="mt-4 text-2xl font-semibold text-white">{point.title}</h3>
            <p className="mt-3 text-base text-white/95">{point.description}</p>
            <a href="#contact" className="btn-secondary mt-6 inline-flex items-center gap-2">
              <span>Know More</span>
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
