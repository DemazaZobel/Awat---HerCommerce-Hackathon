import { HandHelping, Users, Zap } from "lucide-react";
import Image from "next/image";
import { Hero45 } from "@/components/Hero";
import entrepreneurImg from "../public/woman.png"; // replace with your image

export default function Home() {
  const features = [
    {
      icon: <HandHelping className="h-auto w-5" />,
      title: "Trusted Agents",
      description:
        "Our network of verified agents helps women entrepreneurs sell their products nationwide, even without smartphones.",
    },
    {
      icon: <Users className="h-auto w-5" />,
      title: "Nationwide Reach",
      description:
        "Connect directly with buyers across Ethiopia and expand your customer base beyond local markets.",
    },
    {
      icon: <Zap className="h-auto w-5" />,
      title: "Fast Product Management",
      description:
        "Easily manage your products, inventory, and promotions through our intuitive platform.",
    },
  ];

  return (
    <main className="bg-gradient-to-br from-amber-50 to-green-50 min-h-screen -mt-40">
      {/* Navbar */}
      

      {/* Hero Section */}
      <Hero45
        badge="AndNet+"
        heading="Empowering Ethiopian Women Entrepreneurs"
        imageSrc={entrepreneurImg.src}
        imageSize=
        imageAlt="Woman Entrepreneur"
        features={features}
      />

      {/* About Section */}
      <section id="about" className="px-10 py-20 bg-white">
        <h2 className="text-4xl font-bold text-green-800 mb-6 text-center">
          About AndNet+
        </h2>
        <p className="text-gray-700 text-lg max-w-4xl mx-auto text-center">
          AndNet+ bridges the gap for women-led businesses in Ethiopia. Our
          platform connects entrepreneurs to agents and buyers, helping them
          reach new markets, manage products efficiently, and grow their
          business sustainably.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-green-900 text-white py-12 mt-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Tagline */}
          <div>
            <h3 className="text-2xl font-bold mb-4">AndNet+</h3>
            <p className="text-gray-300">
              Empowering Ethiopian women entrepreneurs nationwide — connecting
              sellers, agents, and buyers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about">About</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
            <p className="text-gray-300">Email: support@andnetplus.com</p>
            <p className="text-gray-300">Phone: +251 900 123 456</p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-amber-400">Facebook</a>
              <a href="#" className="hover:text-amber-400">Instagram</a>
              <a href="#" className="hover:text-amber-400">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-green-700 pt-6 text-center text-gray-400">
          © 2025 AndNet+. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
