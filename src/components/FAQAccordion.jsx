import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQAccordion = ({ faqs, openIndex, setOpenIndex }) => (
  <div className="space-y-3">
    {faqs.map((faq, index) => {
      const isOpen = index === openIndex;
      return (
        <article key={faq.question} className="glass rounded-xl2 text-white">
          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-4 text-left text-base font-bold [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] md:text-lg"
            style={{ color: "#FFFFFF" }}
            onClick={() => setOpenIndex(isOpen ? null : index)}
            aria-expanded={isOpen}
          >
            {faq.question}
            <ChevronDown size={18} className={`transition ${isOpen ? "rotate-180 text-primary" : "text-white"}`} />
          </button>
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.26 }}
                className="overflow-hidden"
              >
                <p className="px-4 pb-4 text-sm" style={{ color: "#FFFFFF" }}>{faq.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </article>
      );
    })}
  </div>
);

export default FAQAccordion;
