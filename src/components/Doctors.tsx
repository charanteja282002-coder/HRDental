import React from 'react';
import { Phone, Mail } from 'lucide-react';

export default function Doctors() {
  const doctors = [
    {
      name: 'Dr. Ramya',
      title: 'Lead Dentist & Specialist',
      qualifications: 'BDS, Root Canal & Implantology',
      description: 'Specialized in Root Canal Treatment, Cosmetic Dentistry, and Implantology with years of experience delivering compassionate dental care.',
      specialties: ['Root Canal', 'Cosmetic', 'Implants', 'Pediatric'],
      image: '/WhatsApp_Image_2026-03-20_at_9.55.11_AM.jpeg'
    },
    {
      name: 'Dr. Hema Sudha',
      title: 'Chief Dentist & Orthodontist',
      qualifications: 'MDS Orthodontics',
      description: 'Expert in Orthodontics and Clear Aligners. Creating beautiful, confident smiles through modern techniques and personalized care.',
      specialties: ['Orthodontics', 'Aligners', 'Braces', 'Alignment'],
      image: '/WhatsApp_Image_2026-03-20_at_9.55.23_AM.jpeg'
    }
  ];

  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Doctors</h2>
          <p className="text-gray-600">Highly qualified dental professionals dedicated to your care</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {doctors.map((doctor, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
                <p className="text-sm text-teal-600 font-semibold mb-1">{doctor.title}</p>
                <p className="text-xs text-gray-500 mb-3">{doctor.qualifications}</p>
                <p className="text-gray-700 text-sm mb-4">{doctor.description}</p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {doctor.specialties.map((specialty, idx) => (
                      <span key={idx} className="bg-teal-50 text-teal-600 text-xs px-2 py-1 rounded">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <a
                    href="tel:919618909370"
                    className="flex items-center space-x-2 text-sm text-gray-700 hover:text-teal-600"
                  >
                    <Phone size={16} />
                    <span>9618909370</span>
                  </a>
                  <a
                    href="mailto:hr.dentalhospital23@gmail.com"
                    className="flex items-center space-x-2 text-sm text-gray-700 hover:text-teal-600"
                  >
                    <Mail size={16} />
                    <span>hr.dentalhospital23@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
