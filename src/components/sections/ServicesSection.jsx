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
    </div>
  </section>
);

export default ServicesSection;
