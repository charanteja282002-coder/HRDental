import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface NavigationProps {
  onBookAppointment: () => void;
}

export default function Navigation({ onBookAppointment }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Doctors', id: 'doctors' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img src="/Screenshot_2026-03-19_083433.png" alt="HR Dental Hospital" className="h-12 w-auto" />
            <div>
              <div className="text-sm font-bold text-gray-900">HR Dental</div>
              <div className="text-xs text-gray-500">Hospital</div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="px-4 py-2 text-gray-700 hover:text-teal-600 font-medium text-sm transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onBookAppointment}
              className="ml-4 bg-teal-600 text-white px-5 py-2 rounded-lg font-medium text-sm hover:bg-teal-700 transition-all flex items-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Book Now</span>
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm font-medium"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onBookAppointment();
                setIsOpen(false);
              }}
              className="w-full mx-4 mt-2 bg-teal-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-teal-700"
            >
              Book Appointment
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
