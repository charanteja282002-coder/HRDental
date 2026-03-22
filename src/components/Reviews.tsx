import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function Reviews() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const reviews = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Dr. Ramya transformed my root canal experience! Painless procedure with meticulous care. Highly recommended!',
      service: 'Root Canal Treatment'
    },
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Dr. Hema Sudha gave me a perfect smile with clear aligners. Professional, friendly, and results exceeded expectations.',
      service: 'Orthodontic Treatment'
    },
    {
      name: 'Anjali Verma',
      rating: 5,
      text: 'Best dental clinic in Tirupati! The entire team is so welcoming. My cosmetic dentistry results are amazing.',
      service: 'Cosmetic Dentistry'
    },
    {
      name: 'Vikram Singh',
      rating: 5,
      text: 'Excellent service and state-of-the-art facilities. Dr. Ramya is highly skilled and very patient. Trusted them completely.',
      service: 'Dental Implant'
    },
    {
      name: 'Divya Patel',
      rating: 5,
      text: 'My child feels so comfortable here! The pediatric care is excellent. The doctors are gentle and explain everything.',
      service: 'Pediatric Dentistry'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">5.0 Rating</h2>
          <p className="text-xl text-gray-600">Trusted by 97+ satisfied patients</p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-12 min-h-64 flex flex-col justify-between">
            <div>
              <p className="text-lg text-gray-700 mb-6 italic leading-relaxed">
                "{reviews[currentSlide].text}"
              </p>
              <div className="flex space-x-1 mb-4">
                {[...Array(reviews[currentSlide].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-gray-900">{reviews[currentSlide].name}</p>
              <p className="text-sm text-teal-600">{reviews[currentSlide].service}</p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-teal-600 text-white hover:bg-teal-700 transition-colors flex items-center justify-center"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-teal-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-teal-600 text-white hover:bg-teal-700 transition-colors flex items-center justify-center"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-xl p-8 text-center shadow-md">
            <p className="text-4xl font-bold text-teal-600 mb-2">97+</p>
            <p className="text-gray-700 font-medium">Satisfied Patients</p>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-md">
            <p className="text-4xl font-bold text-teal-600 mb-2">5.0</p>
            <p className="text-gray-700 font-medium">Google Rating</p>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-md">
            <p className="text-4xl font-bold text-teal-600 mb-2">100%</p>
            <p className="text-gray-700 font-medium">Customer Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
