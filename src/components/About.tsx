import React from 'react';
import { Zap, Heart, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About HR Dental Hospital</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Delivering excellence in dental care with modern technology and compassionate service since day one.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.pexels.com/photos/3683099/pexels-photo-3683099.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="HR Dental Hospital facility"
              className="w-full h-96 object-cover"
            />
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-gray-700 leading-relaxed">
                Located in the heart of Tiruchanoor, near Padmavathi Ammavari Temple Tank, HR Dental Hospital is a state-of-the-art dental care facility. We combine advanced technology with expert care to transform smiles and build confidence.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Zap className="w-6 h-6 text-teal-600 mt-1" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Expert Professionals</h3>
                  <p className="text-gray-600 text-sm">Highly qualified dentists with years of experience</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Heart className="w-6 h-6 text-teal-600 mt-1" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Patient-Centric Care</h3>
                  <p className="text-gray-600 text-sm">Your comfort and satisfaction is our priority</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-teal-600 mt-1" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Modern Technology</h3>
                  <p className="text-gray-600 text-sm">Latest equipment and digital diagnostics</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Visit Us</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Gate No. 5, Tiruchanoor<br />
                Near Padmavathi Temple Tank<br />
                Tirupati, Andhra Pradesh<br />
                <span className="text-teal-600 font-semibold mt-2 block">9:00 AM - 9:00 PM Daily</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
