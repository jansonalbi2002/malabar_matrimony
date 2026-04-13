import { ShieldCheck, UserCheck, HeartHandshake } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <UserCheck className="w-10 h-10 text-gold" />,
      title: 'Verified Profiles',
      description: 'Every profile goes through a rigorous manual verification process to ensure authenticity and high quality.'
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-gold" />,
      title: 'Strict Privacy',
      description: 'Your data is encrypted and secure. You control who sees your photos and contact information.'
    },
    {
      icon: <HeartHandshake className="w-10 h-10 text-gold" />,
      title: 'Personalized Matchmaking',
      description: 'Our expert relationship managers hand-pick matches that align with your family values and preferences.'
    }
  ];

  return (
    <section id="features" className="py-24 bg-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-green mb-4">
            Why Choose Malabar Matrimony?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We blend traditional values with modern technology to provide you with the most reliable matchmaking experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
            >
              {/* Decorative top border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              
              <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mb-6 group-hover:bg-green/5 transition-colors">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-semibold font-montserrat text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Kasavu-inspired pattern at the bottom */}
      <div className="absolute bottom-0 left-0 w-full kasavu-border"></div>
    </section>
  );
};

export default Features;
