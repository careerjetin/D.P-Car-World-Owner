import { motion } from "framer-motion";
import { Star } from "lucide-react";
import siteContent from "../../data/siteContent";

const TestimonialsSection = () => (
  <section id="testimonials" className="py-16">
    <div className="section-wrap">
      <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="text-3xl font-bold text-white md:text-4xl">
        What Customers Say
      </motion.h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {siteContent.testimonials.map((item, idx) => (
          <motion.article key={item.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: idx * 0.08 }} className="glass rounded-[24px] p-5">
            <div className="mb-3 flex items-center gap-1 text-accent">{Array.from({ length: item.rating }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
            <p className="text-sm text-white/95">"{item.quote}"</p>
            <p className="mt-4 text-sm font-semibold text-white">{item.name}</p>
            <p className="text-xs text-white/92">{item.location} • {item.vehicle}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
