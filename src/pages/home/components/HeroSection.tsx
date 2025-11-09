
import { Button } from '../../../components/base/Button';

export const HeroSection = () => {
  return (
    <section className="relative min-h-[400px] bg-gradient-to-br from-amber-50 to-orange-50 overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://readdy.ai/api/search-image?query=Warm%20cozy%20coffee%20shop%20interior%20with%20people%20having%20conversations%2C%20natural%20lighting%20streaming%20through%20large%20windows%2C%20wooden%20tables%20and%20comfortable%20seating%2C%20friendly%20atmosphere%2C%20realistic%20photography%20style%2C%20soft%20warm%20tones%2C%20inviting%20ambiance%2C%20community%20gathering%20space&width=375&height=400&seq=hero-bg&orientation=portrait"
          alt="Coffee shop atmosphere"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10 px-6 py-12 text-center text-white">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
            ))}
          </div>
          <span className="ml-2 text-sm">3,000+ customer reviews</span>
        </div>
        
        <h1 className="text-2xl font-bold mb-4 leading-tight">
          In Houston, strangers<br />
          meet every Sunday for coffee
        </h1>
        
        <Button size="lg" className="mb-4">
          Book your seat
        </Button>
        
        <p className="text-sm opacity-90">
          Love your Nova or your money back - no questions asked.
        </p>
      </div>
    </section>
  );
};
