import React from 'react';
import { MessageCircle, Instagram, Clock, MapPin, Star } from 'lucide-react';

interface HeroProps {
  onBookAppointment: () => void;
}

export default function Hero({ onBookAppointment }: HeroProps) {
  return (
    <section id="home" className="pt-28 pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Your Perfect Smile,<br />Our <span className="text-teal-600">Priority</span>
              </h1>
              <p className="text-lg text-gray-600">
                Expert dental care with a personal touch. Modern technology, compassionate service.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Star className="w-5 h-5 text-teal-600 mt-1" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">5.0 Rating</p>
                  <p className="text-sm text-gray-600">Trusted by 97+ verified patients</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Clock className="w-5 h-5 text-teal-600 mt-1" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Open Daily 9 AM - 9 PM</p>
                  <p className="text-sm text-gray-600">Your convenience, our commitment</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <MapPin className="w-5 h-5 text-teal-600 mt-1" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Gate No. 5, Padmavathi Temple</p>
                  <p className="text-sm text-gray-600">Easy to find, easy to reach</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={onBookAppointment}
                className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all shadow-md"
              >
                Book Appointment
              </button>
              <a
                href="https://wa.me/919618909370"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.instagram.com/hr_dental_hospital/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-700 transition-all shadow-md"
              >
                <Instagram className="w-5 h-5" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Modern dental clinic"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-teal-50 rounded-full blur-3xl opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
