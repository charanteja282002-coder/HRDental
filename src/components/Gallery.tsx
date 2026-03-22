import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/3807508/pexels-photo-3807508.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Modern dental clinic interior',
      category: 'Clinic'
    },
    {
      src: 'https://images.pexels.com/photos/3807512/pexels-photo-3807512.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Advanced dental equipment',
      category: 'Equipment'
    },
    {
      src: 'https://images.pexels.com/photos/3807510/pexels-photo-3807510.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Professional dental treatment',
      category: 'Treatment'
    },
    {
      src: 'https://images.pexels.com/photos/3807519/pexels-photo-3807519.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Smile transformation result',
      category: 'Results'
    },
    {
      src: 'https://images.pexels.com/photos/3807520/pexels-photo-3807520.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Reception area with welcoming design',
      category: 'Facility'
    },
    {
      src: 'https://images.pexels.com/photos/3807521/pexels-photo-3807521.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Pediatric dental care setup',
      category: 'Pediatric'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Gallery</h2>
          <p className="text-xl text-gray-600">State-of-the-art facility and patient transformations</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group h-72"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center">
                    <span className="text-2xl">+</span>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <p className="text-white font-semibold">{image.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-16 bg-gradient-to-r from-pink-500 via-red-500 to-orange-400 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Follow Us on Instagram</h3>
          <p className="text-white text-lg mb-8">More before & after transformations and daily updates</p>
          <a
            href="https://www.instagram.com/hr_dental_hospital/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400 px-8 py-3 rounded-lg font-bold text-lg hover:underline transition-all"
          >
            @hr_dental_hospital
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
            >
              <X size={24} />
            </button>
            <img src={selectedImage} alt="Gallery" className="w-full h-auto rounded-lg" />
          </div>
        </div>
      )}
    </section>
  );
}
