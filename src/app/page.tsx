"use client";
import Image from "next/image";
import Link from "next/link";

export default function HealthCareConnect() {
  return (
    <main className="bg-gradient-to-b from-green-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-green-700 italic">🏥 HealthCare Connect</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-green-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-green-600">About</Link></li>
            <li><Link href="#services" className="hover:text-green-600">Services</Link></li>
            <li><Link href="#contact" className="hover:text-green-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section (Pic 1) */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center text-center text-white">
        <Image src="/health-banner.jpg" alt="Doctor Consultation" layout="fill" objectFit="cover" className="z-[-1] brightness-75" />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-6xl font-extrabold italic mb-6">Your Health, Our Priority</h2>
          <p className="text-xl italic">
            Consult certified doctors anytime, anywhere.  
            Trusted by thousands of patients across the country.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-24 text-center">
        <h2 className="text-4xl font-bold italic text-green-700 mb-10">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-4xl mx-auto leading-relaxed">
          HealthCare Connect is a modern telemedicine platform built to provide **accessible and affordable healthcare**.  
          We make it simple for patients to book online consultations, access digital prescriptions, and maintain secure health records.  
          <br /><br />
          Our network includes specialists in **general medicine, pediatrics, cardiology, dermatology, and more.**  
          We are committed to your well-being, making healthcare fast, secure, and reliable.
        </p>
      </section>

      {/* Services Section (Pic 2 + Cards) */}
      <section id="services" className="container mx-auto py-24">
        <h2 className="text-4xl font-bold italic text-green-700 text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <Image src="/s.jpg" alt="Healthcare Services" width={600} height={400} className="rounded-2xl shadow-lg" />
          <div className="grid gap-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">👨‍⚕️ Online Consultation</h3>
              <p className="italic text-gray-700">Video calls with certified doctors at your convenience.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">💊 E-Prescriptions</h3>
              <p className="italic text-gray-700">Get prescriptions instantly after your consultation.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🧪 Lab Test Booking</h3>
              <p className="italic text-gray-700">Book lab tests with home sample collection and fast reports.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">📂 Health Records</h3>
              <p className="italic text-gray-700">Secure cloud-based storage for all your medical history.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-24 text-center">
        <h2 className="text-4xl font-bold italic text-green-700 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Have a question or need help booking a consultation?  
          Our support team is available 24/7 to guide you.
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-green-700 text-white w-full py-3 rounded-full hover:bg-green-800 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 py-6 text-center text-white">
        <p className="italic">© 2025 HealthCare Connect. Your trusted health partner 💚</p>
      </footer>
    </main>
  );
}
