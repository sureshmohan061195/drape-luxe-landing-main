import heroImage from "@/assets/hero-saree.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Elegant saree collection"
          className="w-full h-full object-cover"
        />
        <div className="saree-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-6 animate-fade-up">
          Elegance in 
          <span className="block premium-gradient bg-clip-text text-transparent">
            Every Drape
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto animate-slide-left">
          Discover our exclusive collection of handcrafted sarees, where tradition meets luxury in perfect harmony.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up">
          <button className="premium-button text-lg px-8 py-4">
            Explore Collections
          </button>
          <button className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-white/20 hover:scale-105">
            Watch Our Story
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/80 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;