import React from 'react';
import { Zap, Smile, Sparkles, Crown, Baby, Heart } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Zap,
      title: 'Root Canal Treatment',
      description: 'Pain-free treatment with modern techniques'
    },
    {
      icon: Smile,
      title: 'Cosmetic Dentistry',
      description: 'Smile design and teeth whitening'
    },
    {
      icon: Sparkles,
      title: 'Orthodontics',
      description: 'Braces and aligners for perfect alignment'
    },
    {
      icon: Crown,
      title: 'Dental Implants',
      description: 'Permanent solutions for missing teeth'
    },
    {
      icon: Baby,
      title: 'Pediatric Dentistry',
      description: 'Gentle care for children'
    },
    {
      icon: Heart,
      title: 'General Dentistry',
      description: 'Preventive and restorative care'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600">Comprehensive dental care for the whole family</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:border-teal-600 hover:shadow-md transition-all"
              >
                <IconComponent className="w-10 h-10 text-teal-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
