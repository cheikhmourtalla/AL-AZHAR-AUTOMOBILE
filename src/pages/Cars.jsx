import CarCard from "../components/CarCard";

import car1 from "../assets/car1.jpg";
import car2 from "../assets/car2.jpg";
import car3 from "../assets/car3.jpg";
import car4 from "../assets/car4.jpg";
import car5 from "../assets/car5.jpg";
import car6 from "../assets/car6.jpg";

export default function Cars() {
  const cars = [
    { image: car1, name: "Toyota Prado", price: "60000 FCFA" },
    { image: car2, name: "Hyundai Tucson", price: "45000 FCFA" },
    { image: car3, name: "Kia Sportage", price: "40000 FCFA" },
    { image: car4, name: "Toyota Corolla", price: "30000 FCFA" },
    { image: car5, name: "Nissan Qashqai", price: "42000 FCFA" },
    { image: car6, name: "Range Rover", price: "90000 FCFA" },
  ];

  return (
    <section
      id="cars"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-20 bg-white dark:bg-gray-900 text-black dark:text-white"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 sm:mb-12">
        Nos voitures
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {cars.map((car, i) => (
          <CarCard key={i} {...car} />
        ))}
      </div>
    </section>
  );
}