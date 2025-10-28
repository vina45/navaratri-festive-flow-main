import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const goddessData = [
  {
    day: 1,
    name: "Shailaputri",
    color: "Orange",
    colorClass: "bg-festival-orange",
    mantra: "Om Devi Shailaputryai Namah",
    description: "Daughter of the mountains, embodiment of nature",
  },
  {
    day: 2,
    name: "Brahmacharini",
    color: "White",
    colorClass: "bg-white",
    textDark: true,
    mantra: "Om Devi Brahmacharinyai Namah",
    description: "Symbol of penance and devotion",
  },
  {
    day: 3,
    name: "Chandraghanta",
    color: "Red",
    colorClass: "bg-festival-red",
    mantra: "Om Devi Chandraghantayai Namah",
    description: "Warrior goddess with moon-shaped bell",
  },
  {
    day: 4,
    name: "Kushmanda",
    color: "Royal Blue",
    colorClass: "bg-blue-600",
    mantra: "Om Devi Kushmandayai Namah",
    description: "Creator of the universe with her divine smile",
  },
  {
    day: 5,
    name: "Skandamata",
    color: "Yellow",
    colorClass: "bg-yellow-500",
    textDark: true,
    mantra: "Om Devi Skandamatayai Namah",
    description: "Mother of Lord Kartikeya, bestows wisdom",
  },
  {
    day: 6,
    name: "Katyayani",
    color: "Green",
    colorClass: "bg-green-600",
    mantra: "Om Devi Katyayanyai Namah",
    description: "Fierce warrior form, destroyer of evil",
  },
  {
    day: 7,
    name: "Kalaratri",
    color: "Grey",
    colorClass: "bg-gray-700",
    mantra: "Om Devi Kalaratryai Namah",
    description: "Fierce form that destroys darkness and evil",
  },
  {
    day: 8,
    name: "Mahagauri",
    color: "Pink",
    colorClass: "bg-pink-500",
    mantra: "Om Devi Mahagauryai Namah",
    description: "Symbol of purity and serenity",
  },
  {
    day: 9,
    name: "Siddhidatri",
    color: "Purple",
    colorClass: "bg-festival-purple",
    mantra: "Om Devi Siddhidatryai Namah",
    description: "Bestower of supernatural powers and perfection",
  },
];

const NineDays = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-sriracha text-4xl md:text-5xl text-center mb-12 text-accent"
      >
        Nine Days of Divine Goddesses
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goddessData.map((goddess, index) => (
          <motion.div
            key={goddess.day}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="gradient-card rounded-2xl overflow-hidden glow-gold hover:scale-105 transition-transform duration-300"
          >
            <div className={`${goddess.colorClass} p-6 text-center`}>
              <div className={`text-6xl font-bold mb-2 ${goddess.textDark ? 'text-gray-800' : 'text-white'}`}>
                {goddess.day}
              </div>
              <div className={`text-sm font-semibold ${goddess.textDark ? 'text-gray-700' : 'text-white/90'}`}>
                Day {goddess.day} • {goddess.color}
              </div>
            </div>

            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-bold text-accent text-center">
                {goddess.name}
              </h3>
              
              <p className="text-sm text-foreground/80 text-center italic">
                {goddess.description}
              </p>
              
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                  Mantra
                </p>
                <p className="font-semibold text-secondary text-sm">
                  {goddess.mantra}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default NineDays;
