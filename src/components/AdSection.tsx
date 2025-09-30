interface AdSectionProps {
  image: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  onClick?: () => void;
}

const AdSection = ({ image, title, subtitle, ctaText, onClick }: AdSectionProps) => {
  return (
    <section className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden cursor-pointer group" onClick={onClick}>
          <img
            src={image}
            alt={title}
            className="w-full h-48 md:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
          <div className="absolute left-8 top-1/2 transform -translate-y-1/2 text-white">
            <h3 className="text-2xl md:text-4xl font-playfair font-bold mb-2">
              {title}
            </h3>
            {subtitle && (
              <p className="text-lg md:text-xl mb-4 opacity-90">
                {subtitle}
              </p>
            )}
            {ctaText && (
              <button className="premium-button">
                {ctaText}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdSection;