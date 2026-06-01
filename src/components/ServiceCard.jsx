import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ServiceCard = ({ service, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.45, delay: index * 0.05 }}
    className="group relative overflow-hidden rounded-[24px] border border-white/25 bg-gradient-to-b from-white/20 to-white/[0.1] p-5 transition hover:-translate-y-2 hover:shadow-glow"
  >
    <div className="absolute -top-14 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-primary/20 blur-2xl" />
    <span className="inline-block rounded-full border border-primary/40 px-3 py-1 text-xs text-orange-50">{service.badge}</span>
    <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
    <p className="mt-2 text-sm text-white/95">{service.description}</p>
    <a href="#contact" className="btn-secondary mt-4 inline-flex items-center gap-2">
      <span className="text-sm">Know More</span>
      <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
    </a>
  </motion.article>
);

export default ServiceCard;
