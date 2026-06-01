import { motion } from "framer-motion";
import { Award, Building2, MapPin, ShieldCheck } from "lucide-react";
import siteContent from "../../data/siteContent";

const AboutSection = () => (
  <section id="about" className="py-16">
    <div className="section-wrap grid gap-8 md:grid-cols-2">
      <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
        <p className="text-sm uppercase tracking-[0.2em] text-primary">Our Story</p>
        <h2 className="mt-2 text-3xl font-bold text-white">Built for Smart Vehicle Ownership in Chhattisgarh</h2>
        <p className="mt-4 text-white/95">
          DP Car World helps customers access premium brand-new vehicles with a high-trust agreement model. We blend dealership reliability with fintech-style affordability.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-white/95">
          <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-primary" />Official warranty and support systems</li>
          <li className="flex items-center gap-2"><Award size={16} className="text-primary" />Transparent pricing and agreement clarity</li>
          <li className="flex items-center gap-2"><Building2 size={16} className="text-primary" />Designed for families and professionals</li>
          <li className="flex items-center gap-2"><MapPin size={16} className="text-primary" />{siteContent.contact.delivery}</li>
          {siteContent.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2"><ShieldCheck size={16} className="text-primary" />{item}</li>
          ))}
        </ul>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} className="grid grid-cols-2 gap-4">
        {siteContent.media.images.map((image, i) => (
          <img
            key={image}
            src={image}
            alt={`DP Car World creative ${i + 1}`}
            loading="lazy"
            className={`h-auto w-full rounded-[22px] border border-white/25 bg-white/10 object-contain shadow-glow ${i === 0 ? "col-span-2" : "max-w-[82%] justify-self-center"}`}
          />
        ))}
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
