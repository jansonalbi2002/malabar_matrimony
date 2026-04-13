import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-green text-ivory/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-ivory/20 pb-12">
          
          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <Heart className="w-6 h-6 text-gold" fill="currentColor" />
              <span className="font-montserrat font-bold text-xl tracking-tight text-white">
                Malabar Matrimony
              </span>
            </a>
            <p className="max-w-md text-sm leading-relaxed mb-6">
              The most trusted and premium matchmaking service for the Kerala community. We bring together modern technology and traditional values.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold font-montserrat mb-4 tracking-wide uppercase text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-gold transition-colors text-sm">Home</a></li>
              <li><a href="#search" className="hover:text-gold transition-colors text-sm">Search Profiles</a></li>
              <li><a href="#stories" className="hover:text-gold transition-colors text-sm">Success Stories</a></li>
              <li><a href="#pricing" className="hover:text-gold transition-colors text-sm">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold font-montserrat mb-4 tracking-wide uppercase text-sm">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-gold transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gold transition-colors text-sm">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors text-sm">Refund Policy</a></li>
            </ul>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Malabar Matrimony. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Crafted with precision & care.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
