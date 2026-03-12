import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-20 bg-gray-100 dark:bg-gray-900 text-black dark:text-white"
    >
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-10"
      >
        À propos
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center text-base sm:text-lg md:text-xl mb-6 leading-relaxed"
      >
        AL AZHAR AUTOMOBILE est une entreprise sénégalaise spécialisée dans la location de voitures.
        Depuis sa création, nous nous engageons à fournir des véhicules modernes, confortables et bien entretenus
        pour répondre aux besoins de nos clients, qu’ils soient particuliers, professionnels ou touristes.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center text-base sm:text-lg md:text-xl mb-6 leading-relaxed"
      >
        Notre mission est d’offrir un service fiable, accessible et sécurisé. 
        Nous nous efforçons de rendre chaque expérience de location simple, rapide et agréable. 
        Grâce à notre flotte diversifiée, nous avons le véhicule adapté à chaque type de trajet : déplacements urbains,
        voyages interurbains ou événements spéciaux.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto text-center text-base sm:text-lg md:text-xl mb-6 leading-relaxed"
      >
        Chez AL AZHAR AUTOMOBILE, nous croyons en la satisfaction client avant tout. 
        C’est pourquoi nous garantissons un suivi personnalisé, des conseils pour choisir le véhicule idéal
        et un service après-location efficace.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="max-w-3xl mx-auto text-center text-base sm:text-lg md:text-xl leading-relaxed"
      >
        Notre vision est de devenir la référence en matière de location de voitures au Sénégal, 
        en combinant qualité, sécurité et innovation pour offrir une expérience unique à nos clients.
      </motion.p>
    </section>
  );
}