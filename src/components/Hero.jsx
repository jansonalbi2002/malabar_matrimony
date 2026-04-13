// Removed unused lucide-react imports

const Hero = () => {
  return (
    <div id="home" className="relative min-h-screen py-32 flex flex-col justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600093863489-0ae6b3be2868?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-green/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-green to-transparent opacity-80" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Hero Content */}
        <div className="text-center max-w-3xl mb-12">
          <span className="text-gold font-semibold tracking-wider uppercase text-sm mb-4 block">
            Premium Matchmaking Service
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat leading-tight mb-6 drop-shadow-lg">
            Find Your Perfect Match in the <span className="text-gold">Heart of Malabar</span>
          </h1>
          <p className="text-lg md:text-xl text-ivory/90 mb-8 font-light">
            Bringing together tradition and modernity for the perfect beginning of your happily ever after.
          </p>
        </div>

        {/* Aesthetic Image Gallery */}
        <div className="w-full max-w-5xl mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <div className="overflow-hidden rounded-2xl shadow-xl transform hover:-translate-y-2 transition-all duration-300 md:mt-12 border-2 border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800" 
              alt="Happy Couple" 
              className="w-full h-80 object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="overflow-hidden rounded-2xl shadow-xl transform hover:-translate-y-2 transition-all duration-300 border-2 border-gold/40 relative z-20">
            <img 
              src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800" 
              alt="Wedding Details" 
              className="w-full h-80 md:h-96 object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="overflow-hidden rounded-2xl shadow-xl transform hover:-translate-y-2 transition-all duration-300 md:mt-12 border-2 border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800" 
              alt="Wedding Event" 
              className="w-full h-80 object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-ivory to-transparent z-10" />
    </div>
  );
};

export default Hero;
