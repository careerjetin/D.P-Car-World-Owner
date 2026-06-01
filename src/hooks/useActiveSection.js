import { useEffect, useState } from "react";

const useActiveSection = (ids) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const updateActiveSection = () => {
      const headerOffset = 140;
      const current = sections.reduce((selected, section) => {
        const top = section.getBoundingClientRect().top - headerOffset;
        if (top <= 0) return section.id;
        return selected;
      }, sections[0].id);

      setActive(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [ids]);

  return active;
};

export default useActiveSection;
