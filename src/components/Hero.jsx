import { motion } from "framer-motion";
import { ArrowDownCircle, Sparkles } from "lucide-react";
import siteContent from "../data/siteContent";

const Hero = () => {
  const { hero } = siteContent;

  return (
    <section id="home" className="pt-4">
      <div className="section-wrap">
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-card/50 shadow-glow">
          <img src={hero.poster} alt="DP Car World hero" className="h-[62vh] w-full object-cover md:h-[78vh]" fetchPriority="high" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-8 grid gap-6 rounded-[28px] border border-white/10 bg-card/40 p-6 md:grid-cols-[1.5fr_1fr]"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-xs text-orange-100">
              <Sparkles size={14} className="text-primary" /> India's Smartest Car Ownership Program
            </p>
            <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">Get Your Dream Car At Just <span className="text-primary">50% Cost</span></h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80 md:text-base">Drive a brand-new car for 5 years with insurance coverage, no EMI burden, and refund benefits on agreement completion.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={hero.ctas[0].href} className="btn-primary">{hero.ctas[0].label}</a>
              <a href={hero.ctas[1].href} className="btn-secondary">{hero.ctas[1].label}</a>
            </div>
          </div>
          <div className="grid gap-3">
            {hero.bullets.map((item) => (
              <div key={item} className="glass rounded-xl2 px-4 py-3 text-sm text-white/90">{item}</div>
            ))}
            <a href="#benefits" className="btn-secondary inline-flex items-center justify-center gap-2">
              Explore Benefits <ArrowDownCircle size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

