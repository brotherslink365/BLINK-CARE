import React, { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    image: '/banner_service.jpg',
    alt: 'Best Service and Speed'
  },
  {
    id: 2,
    image: '/banner_gaming.jpg',
    alt: 'Best Gaming Experience'
  },
  {
    id: 3,
    image: '/banner_support.jpg',
    alt: '24/7 Support'
  }
];

const BannerCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000); // 4 seconds per slide

    return () => clearInterval(slideInterval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full relative overflow-hidden rounded-xl shadow-md group">
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="w-full flex-shrink-0 relative bg-gray-200"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-auto"
            />
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentSlide === index
              ? 'bg-white w-5'
              : 'bg-white/50 hover:bg-white/80'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerCarousel;
