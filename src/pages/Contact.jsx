import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();
  const [success, setSuccess] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_gl7ywcc",
        "template_emtxu3p",
        form.current,
        "dvJKZOfevJtb9Addj"
      )
      .then(
        () => {
          setSuccess("Votre message a été envoyé !");
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          setSuccess("Erreur, veuillez réessayer.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-20 bg-gray-100 dark:bg-gray-900 text-black dark:text-white"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-10">
        Contact
      </h1>

      <div className="max-w-4xl mx-auto">
        <form ref={form} onSubmit={sendEmail} className="space-y-5 sm:space-y-6">

          <input
            type="text"
            name="user_name"
            placeholder="Votre nom"
            required
            className="w-full border p-3 sm:p-4 rounded bg-white dark:bg-gray-800 dark:border-gray-600 text-sm sm:text-base"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Votre email"
            required
            className="w-full border p-3 sm:p-4 rounded bg-white dark:bg-gray-800 dark:border-gray-600 text-sm sm:text-base"
          />

          <textarea
            name="message"
            placeholder="Votre message"
            required
            className="w-full border p-3 sm:p-4 rounded h-32 sm:h-36 bg-white dark:bg-gray-800 dark:border-gray-600 text-sm sm:text-base"
          ></textarea>

          <button
            type="submit"
            className="w-full sm:w-auto bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 transition"
          >
            Envoyer
          </button>

          {success && (
            <p className="text-green-500 text-sm sm:text-base mt-2">
              {success}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}