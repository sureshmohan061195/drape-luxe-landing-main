import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import sareeWide1 from "@/assets/saree-wide-1.jpg";
import sareeWide2 from "@/assets/saree-wide-2.jpg";
import sareeWide3 from "@/assets/saree-wide-3.jpg";
import sareeWide4 from "@/assets/saree-wide-4.jpg";

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: sareeWide1,
      title: "Royal Red Collection",
      description: "Handcrafted silk sarees with intricate gold embroidery",
      price: "Starting from ₹24,999"
    },
    {
      image: sareeWide2,
      title: "Sapphire Elegance",
      description: "Premium blue silk with traditional silver borders",
      price: "Starting from ₹32,999"
    },
    {
      image: sareeWide3,
      title: "Emerald Heritage",
      description: "Luxurious green silk with authentic motifs",
      price: "Starting from ₹28,999"
    },
    {
      image: sareeWide4,
      title: "Rose Gold Majesty",
      description: "Exquisite pink silk with golden zari work",
      price: "Starting from ₹35,999"
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Trending
            <span className="premium-gradient bg-clip-text text-transparent"> Collections</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular saree collections loved by fashion enthusiasts
          </p>
        </div>

        <div className="relative">
          {/* Main Carousel */}
          <div className="relative h-96 md:h-[500px] overflow-hidden rounded-2xl">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                <div className="absolute left-8 bottom-8 text-white max-w-lg">
                  <h3 className="text-2xl md:text-4xl font-playfair font-bold mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-sm md:text-lg mb-4">{slide.description}</p>
                  <p className="text-lg md:text-xl font-semibold text-luxury mb-4">
                    {slide.price}
                  </p>
                  <button className="premium-button">
                    Explore Collection
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-luxury' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;