import React from 'react';
import { Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-white font-bold mb-4">HR Dental Hospital</h3>
            <p className="text-sm text-gray-400">
              Expert dental care with compassion. Your trusted partner for smiles in Tirupati.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-teal-400">Home</a></li>
              <li><a href="#about" className="hover:text-teal-400">About</a></li>
              <li><a href="#doctors" className="hover:text-teal-400">Doctors</a></li>
              <li><a href="#services" className="hover:text-teal-400">Services</a></li>
              <li><a href="#contact" className="hover:text-teal-400">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-teal-400" />
                <a href="tel:919618909370" className="hover:text-teal-400">+91 96189 09370</a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-teal-400" />
                <a href="mailto:hr.dentalhospital23@gmail.com" className="hover:text-teal-400">Email Us</a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-teal-400 mt-0.5" />
                <span className="text-xs">Gate No. 5, Tiruchanoor, Tirupati</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-4 mb-4 md:mb-0">
              <a href="https://www.instagram.com/hr_dental_hospital/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919618909370" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
            <div className="text-center text-sm text-gray-500">
              <p>&copy; {currentYear} HR Dental Hospital. All rights reserved.</p>
              <p className="mt-1">Designed with care for your smile</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
