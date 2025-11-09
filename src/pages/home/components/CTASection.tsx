
import { Button } from '../../../components/base/Button';

export const CTASection = () => {
  const handleBooking = () => {
    // Navigate to booking form
    window.location.href = '/booking';
  };
  
  return (
    <section className="bg-gray-50 py-12 px-6">
      <div className="text-center">
        <span className="inline-block px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full mb-4">
          Join Us
        </span>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Ready to join the conversation?
        </h2>
        <p className="text-gray-600 mb-6">
          Sign up today and experience meaningful connections with new people in your area.
        </p>
        
        <Button size="lg" fullWidth onClick={handleBooking} className="mb-4">
          Reserve your seat
        </Button>
        
        <p className="text-sm text-gray-500">
          <span className="font-medium">150+</span> joined last Sunday
        </p>
        
        <hr className="my-6 border-gray-300" />
        
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-8 flex items-center justify-center">
            <span className="text-xl font-bold text-amber-700" style={{ fontFamily: '"Pacifico", serif' }}>
              logo
            </span>
          </div>
          
          <div className="flex space-x-6 text-sm">
            <a href="/privacy" className="text-gray-600 hover:text-gray-800 underline">
              Privacy Policy
            </a>
            <a href="/terms" className="text-gray-600 hover:text-gray-800 underline">
              Terms of Service
            </a>
          </div>
          
          <p className="text-xs text-gray-500">
            © 2025 NovaConnect. All rights reserved
          </p>
        </div>
      </div>
    </section>
  );
};
