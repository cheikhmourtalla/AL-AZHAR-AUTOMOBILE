import { motion } from "framer-motion";

export default function CarCard({ image, name, price }) {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
     
      <img
        src={image}
        alt={name}
        className="w-full h-40 sm:h-48 md:h-52 lg:h-56 object-cover"
      />

    
      <div className="p-4 sm:p-5">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold dark:text-white">
          {name}
        </h2>

        <p className="text-orange-500 font-semibold text-base sm:text-lg">
          {price} / jour
        </p>

        
        <a
          href={`https://wa.me/221782964386?text=${encodeURIComponent(
            `Bonjour, je souhaite réserver la voiture ${name}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 inline-block w-full text-center sm:w-auto"
        >
          Réserver via WhatsApp
        </a>
      </div>
    </motion.div>
  );
}