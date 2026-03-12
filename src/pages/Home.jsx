import bg from "../assets/car-bg.jpg";

export default function Home() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-white text-center"
    >
      <div
        className="absolute inset-0 bg-cover bg-center blur-sm"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 px-6">
        <h1 className="text-5xl font-bold mb-4">
          AL AZHAR AUTOMOBILE
        </h1>

        <p className="text-lg max-w-xl mx-auto mb-6">
          Service professionnel de location de voitures au Sénégal.
          Des véhicules modernes et fiables pour tous vos déplacements.
        </p>

        <a
          href="#cars"
          className="bg-orange-500 px-6 py-3 rounded-lg hover:bg-orange-600"
        >
          Voir nos voitures
        </a>
      </div>
    </section>
  );
}