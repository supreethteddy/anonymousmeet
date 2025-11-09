
import { useState } from 'react';
import { Header } from '../../components/feature/Header';
import { TabBar } from '../../components/feature/TabBar';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    interests: [] as string[],
    personality: '',
    experience: '',
    dietary: '',
    availability: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const interests = [
    'Travel', 'Books', 'Food', 'Art', 'Music', 'Sports', 
    'Technology', 'Nature', 'Photography', 'Movies', 'Fitness', 'Cooking'
  ];

  const personalities = [
    'Outgoing & Social',
    'Thoughtful & Reflective', 
    'Creative & Artistic',
    'Analytical & Logical',
    'Adventurous & Spontaneous',
    'Calm & Peaceful'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submitData = {
        ...formData,
        interests: formData.interests.join(', ')
      };

      const response = await fetch('https://readdy.ai/api/form/d48cairhnd8fvojd2tfg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(submitData).toString()
      });

      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        
        <main className="pt-20 pb-20 px-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-check-line text-green-600 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              You're all set!
            </h1>
            <p className="text-gray-600 mb-6">
              We'll match you with the perfect group and send you the details soon. Get ready for an amazing Sunday!
            </p>
            <Button onClick={() => window.location.href = '/'}>
              Back to Home
            </Button>
          </div>
        </main>
        
        <TabBar />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20 pb-20 px-6">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Step {currentStep} of 3</span>
            <span className="text-sm text-gray-600">{Math.round((currentStep / 3) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-amber-700 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} data-readdy-form>
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Tell us about yourself</h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                    Age Range
                  </label>
                  <select
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select your age range</option>
                    <option value="18-25">18-25</option>
                    <option value="26-35">26-35</option>
                    <option value="36-45">36-45</option>
                    <option value="46-55">46-55</option>
                    <option value="56+">56+</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-6">
                <Button 
                  type="button" 
                  onClick={nextStep} 
                  fullWidth
                  disabled={!formData.name || !formData.email || !formData.age}
                >
                  Continue
                </Button>
              </div>
            </Card>
          )}

          {/* Step 2: Interests & Personality */}
          {currentStep === 2 && (
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">What are you interested in?</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select your interests (choose 3-5)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {interests.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleInterestToggle(interest)}
                        className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                          formData.interests.includes(interest)
                            ? 'bg-amber-700 text-white border-amber-700'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-amber-700'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label htmlFor="personality" className="block text-sm font-medium text-gray-700 mb-2">
                    How would you describe yourself?
                  </label>
                  <select
                    id="personality"
                    name="personality"
                    value={formData.personality}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select your personality type</option>
                    {personalities.map((personality) => (
                      <option key={personality} value={personality}>{personality}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <Button type="button" onClick={prevStep} variant="outline" fullWidth>
                  Back
                </Button>
                <Button 
                  type="button" 
                  onClick={nextStep} 
                  fullWidth
                  disabled={formData.interests.length < 3 || !formData.personality}
                >
                  Continue
                </Button>
              </div>
            </Card>
          )}

          {/* Step 3: Final Details */}
          {currentStep === 3 && (
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Almost done!</h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                    What are you hoping to get from this experience?
                  </label>
                  <textarea
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    rows={3}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                    placeholder="Tell us what you're looking for..."
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.experience.length}/500 characters
                  </p>
                </div>
                
                <div>
                  <label htmlFor="dietary" className="block text-sm font-medium text-gray-700 mb-2">
                    Any dietary restrictions?
                  </label>
                  <input
                    type="text"
                    id="dietary"
                    name="dietary"
                    value={formData.dietary}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="e.g., Vegetarian, Gluten-free (optional)"
                  />
                </div>
                
                <div>
                  <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Sunday time
                  </label>
                  <select
                    id="availability"
                    name="availability"
                    value={formData.availability}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select your preferred time</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <Button type="button" onClick={prevStep} variant="outline" fullWidth>
                  Back
                </Button>
                <Button 
                  type="submit" 
                  fullWidth
                  disabled={isSubmitting || !formData.availability || formData.experience.length > 500}
                  className={isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
                >
                  {isSubmitting ? 'Booking...' : 'Book My Seat'}
                </Button>
              </div>
            </Card>
          )}
        </form>
      </main>
      
      <TabBar />
    </div>
  );
}
