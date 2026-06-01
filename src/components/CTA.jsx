import { motion } from "framer-motion";

const CTA = () => (
  <section className="py-16">
    <div className="section-wrap">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        className="relative overflow-hidden rounded-[26px] border border-primary/30 px-6 py-10 text-center"
      >
        <div className="absolute inset-0 -z-10 animate-pulseGlow bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.25),transparent_60%)]" />
        <h3 className="text-2xl font-bold text-white md:text-4xl">Ready to Upgrade to a Brand-New Car?</h3>
        <p className="mx-auto mt-2 max-w-2xl text-sm md:text-base" style={{ color: "#FFFFFF" }}>Talk to DP Car World today and get a personalized vehicle plan within minutes.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="btn-primary">Request Callback</a>
          <a href="#vehicles" className="btn-secondary">Browse Cars</a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTA;
