import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="gradient-card rounded-3xl p-8 md:p-12 glow-orange"
      >
        <h2 className="font-sriracha text-4xl md:text-5xl text-center mb-6 text-accent">
          About Navaratri
        </h2>
        
        <div className="space-y-4 text-foreground/90 text-lg leading-relaxed">
          <p>
            <strong className="text-accent">Navaratri</strong>, meaning "nine nights," is one of the most 
            auspicious and widely celebrated Hindu festivals dedicated to Goddess Durga and her nine divine forms, 
            known as <strong className="text-secondary">Navadurga</strong>.
          </p>
          
          <p>
            During these nine sacred nights and ten days, devotees worship the different manifestations of 
            the Divine Mother, each representing unique qualities and virtues. The festival symbolizes the 
            victory of good over evil, as Maa Durga defeated the demon Mahishasura.
          </p>
          
          <p>
            Celebrated with great fervor across India, Navaratri is marked by colorful <strong className="text-festival-orange">Garba</strong> and 
            <strong className="text-festival-purple"> Dandiya</strong> dances, fasting, prayers, and the lighting 
            of <strong className="text-festival-gold">diyas</strong> (oil lamps) to invoke divine blessings.
          </p>
          
          <p className="text-center font-semibold text-xl text-accent pt-4">
            🙏 Jai Mata Di 🙏
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
