import { motion } from "framer-motion";
import heroImage from "@/assets/hero-navaratri.jpg";
import diyaIcon from "@/assets/diya.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Floating Diyas */}
      <motion.img
        src={diyaIcon}
        alt="Diya"
        className="absolute top-20 left-10 w-16 h-16 animate-float glow-gold"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.img
        src={diyaIcon}
        alt="Diya"
        className="absolute top-40 right-20 w-12 h-12 animate-float glow-orange"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      />
      <motion.img
        src={diyaIcon}
        alt="Diya"
        className="absolute bottom-32 left-20 w-14 h-14 animate-float glow-red"
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-sriracha text-6xl md:text-8xl mb-6 gradient-festival bg-clip-text text-transparent glow-gold">
            Happy Navaratri 2025
          </h1>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-foreground/90 mb-8"
        >
          May Maa Durga bless you with strength, joy, and prosperity
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <span className="px-6 py-3 bg-primary rounded-full text-primary-foreground font-semibold glow-red">
            Nine Nights of Devotion
          </span>
          <span className="px-6 py-3 bg-accent rounded-full text-accent-foreground font-semibold glow-gold">
            Nine Forms of Shakti
          </span>
        </motion.div>
      </div>
      
      {/* Decorative Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-festival-gold/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-festival-red/20 rounded-full blur-3xl" />
    </section>
  );
};

export default Hero;
