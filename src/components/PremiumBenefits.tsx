import { Truck, Crown, Shield, Gift } from "lucide-react";

const PremiumBenefits = () => {
  const benefits = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Express Delivery",
      description: "Free premium delivery within 24 hours for all orders above ₹10,000"
    },
    {
      icon: <Crown className="h-8 w-8" />,
      title: "Exclusive Collections",
      description: "Access to limited edition sarees and designer collaborations"
    },
    {
      icon: <Gift className="h-8 w-8" />,
      title: "VIP Rewards",
      description: "Earn exclusive points and unlock special discounts as a premium member"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Quality Guarantee",
      description: "Lifetime authenticity guarantee with hassle-free returns and exchanges"
    }
  ];

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Premium Customer 
            <span className="premium-gradient bg-clip-text text-transparent"> Benefits</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience luxury shopping with our exclusive services designed for discerning customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className="premium-gradient w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:shadow-[var(--premium-shadow)] transition-shadow duration-300">
                {benefit.icon}
              </div>
              
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="premium-button text-lg px-10 py-4">
            Become a Premium Member
          </button>
        </div>
      </div>
    </section>
  );
};

export default PremiumBenefits;