import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-gray-600">We're here to answer your questions and help you smile</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-teal-600 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <Phone className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-gray-900">Phone</h3>
            </div>
            <a href="tel:919618909370" className="text-teal-600 hover:text-teal-700 font-medium text-sm">
              +91 96189 09370
            </a>
            <p className="text-gray-600 text-xs mt-1">Daily 9 AM - 9 PM</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-teal-600 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <Mail className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-gray-900">Email</h3>
            </div>
            <a href="mailto:hr.dentalhospital23@gmail.com" className="text-teal-600 hover:text-teal-700 font-medium text-sm break-all">
              hr.dentalhospital23@gmail.com
            </a>
            <p className="text-gray-600 text-xs mt-1">24-hour response</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-teal-600 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <MapPin className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-gray-900">Location</h3>
            </div>
            <p className="text-gray-700 font-medium text-sm">Gate No. 5, Tiruchanoor</p>
            <p className="text-gray-600 text-xs mt-1">Near Padmavathi Temple</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-teal-600 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <Clock className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-gray-900">Hours</h3>
            </div>
            <p className="text-gray-700 font-medium text-sm">Mon - Sun</p>
            <p className="text-gray-600 text-xs mt-1">9:00 AM - 9:00 PM</p>
          </div>
        </div>

        <div className="bg-white rounded-lg overflow-hidden shadow-md h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.9426472447437!2d79.41895137509104!3d13.628291286829844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d79879c7d7c7d%3A0x8c7d7c7d7c7d7c7d!2sHR%20Dental%20Hospital%2C%20Tiruchanoor!5e0!3m2!1sen!2sin!4v1679829000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
