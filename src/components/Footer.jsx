export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-black dark:text-white px-6 py-8">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
          AL AZHAR AUTOMOBILE
        </h2>

      
        <div className="text-sm sm:text-base">
          <p>📞 Téléphone : +221 78 296 43 86</p>
          <p>✉️ Email : momoseye2017@gmail.com</p>
        </div>

      </div>

     
      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center mt-6">
        © 2026 AL AZHAR AUTOMOBILE - Tous droits réservés
      </p>

    </footer>
  );
}