import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import garbaImage from "@/assets/gallery-garba.jpg";
import durgaImage from "@/assets/gallery-durga.jpg";
import diyasImage from "@/assets/gallery-diyas.jpg";
import rangoliImage from "@/assets/gallery-rangoli.jpg";

const galleryImages = [
  {
    src: garbaImage,
    alt: "Colorful Garba dance celebration",
    title: "Garba Nights",
  },
  {
    src: durgaImage,
    alt: "Goddess Durga idol",
    title: "Maa Durga",
  },
  {
    src: diyasImage,
    alt: "Glowing diyas arrangement",
    title: "Divine Lights",
  },
  {
    src: rangoliImage,
    alt: "Beautiful rangoli design",
    title: "Sacred Rangoli",
  },
];

const Gallery = () => {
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
        Festival Gallery
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {galleryImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative group overflow-hidden rounded-2xl glow-orange hover:glow-gold transition-all duration-300"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div className="p-6 w-full">
                <h3 className="text-2xl font-bold text-white font-sriracha">
                  {image.title}
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
