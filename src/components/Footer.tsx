import { motion } from "framer-motion";
import { Heart, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-border/30">
      <div className="max-w-6xl mx-auto text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="font-sriracha text-4xl text-accent mb-2 flex items-center justify-center gap-2">
            <Heart className="fill-primary text-primary animate-pulse" />
            Jai Mata Di
            <Heart className="fill-primary text-primary animate-pulse" />
          </h3>
          <p className="text-foreground/70 text-lg">
            May this Navaratri bring peace, prosperity, and happiness to all
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6"
        >
          <a
            href="#"
            className="w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300 glow-gold"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300 glow-gold"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300 glow-gold"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-sm text-muted-foreground pt-6 border-t border-border/30"
        >
          <p>© 2025 Navaratri Celebration • Made with devotion and love</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
