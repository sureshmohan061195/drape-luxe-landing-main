import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-burgundy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-playfair font-bold premium-gradient bg-clip-text text-transparent">
              SareeRoyale
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Crafting timeless elegance through exquisite sarees that celebrate the beauty of tradition and luxury.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 hover:text-luxury cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 hover:text-luxury cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 hover:text-luxury cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["Collections", "Premium", "New Arrivals", "Sale", "About Us", "Size Guide"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-gray-300 hover:text-luxury transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-4">Customer Service</h4>
            <div className="space-y-2">
              {["Contact Us", "Shipping Info", "Returns", "FAQ", "Track Order", "Care Guide"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-gray-300 hover:text-luxury transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-luxury flex-shrink-0" />
                <span className="text-gray-300">123 Luxury Lane, Fashion District, Mumbai 400001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-luxury flex-shrink-0" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-luxury flex-shrink-0" />
                <span className="text-gray-300">hello@sareeroyale.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-burgundy-light mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © 2024 SareeRoyale. All rights reserved. | Crafted with love in India
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-luxury text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-300 hover:text-luxury text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;