import { Phone, MessageCircle, Send, User, Mail, IndianRupee } from 'lucide-react';

const Contact = () => {
  const phoneNumber = "916361749567";
  const whatsappMessage = encodeURIComponent("Hi Malabar Matrimony, I would like to know more about your services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-green mb-4">
            Connect with Our Relationship Managers
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We're here to help you take the first step towards a beautiful journey. Reach out to us today.
          </p>
        </div>

        <div className="max-w-4xl mx-auto glass-dark rounded-3xl overflow-hidden shadow-2xl relative">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-gold)_1px,_transparent_1px)] bg-[length:20px_20px]"></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-0">
            
            {/* Contact Info Side */}
            <div className="p-10 md:col-span-2 flex flex-col justify-center bg-green/50 backdrop-blur-sm text-ivory">
              <h3 className="text-2xl font-semibold font-montserrat mb-8">Get in Touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-ivory/70 mb-1 tracking-wider uppercase">Call Us</p>
                    <a href="tel:+916361749567" className="text-xl font-medium hover:text-gold transition-colors">
                      +91 6361749567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-8 border-b border-ivory/20">
                  <div className="w-12 h-12 rounded-full bg-[#25D366]/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-[#25D366]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-ivory/70 mb-2 tracking-wider uppercase">WhatsApp</p>
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-3 px-4 rounded-xl font-semibold transition-all transform hover:-translate-y-1 shadow-lg"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <p className="text-sm text-ivory/60 italic">
                  Our offices are open Monday to Saturday, 9:00 AM to 6:00 PM (IST).
                </p>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-10 md:col-span-3 bg-white">
              <h3 className="text-2xl font-semibold text-gray-900 font-montserrat mb-6">Send an Inquiry</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all text-gray-800"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="tel" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all text-gray-800"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all text-gray-800 resize-none"
                    placeholder="Tell us about what you are looking for..."
                  ></textarea>
                </div>

                <button 
                  type="button"
                  className="w-full bg-gradient-to-r from-gold to-yellow-500 hover:from-yellow-500 hover:to-gold text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  Submit Inquiry
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
