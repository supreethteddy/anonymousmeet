import { useState } from 'react';
import { Header } from '../../components/feature/Header';
import { TabBar } from '../../components/feature/TabBar';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';

const steps = [
  {
    id: 1,
    title: "Quick personality quiz",
    description: "Take a quick quiz so we can seat you with people you'll genuinely click with.",
    icon: "ri-questionnaire-line"
  },
  {
    id: 2,
    title: "Natural table matching",
    description: "Sit with like-minded strangers at a table made for connection.",
    icon: "ri-group-line"
  },
  {
    id: 3,
    title: "We handle the details",
    description: "We do the logistics, you enjoy the experience.",
    icon: "ri-settings-line"
  },
  {
    id: 4,
    title: "Real conversation",
    description: "Arrive and enjoy warm conversation. No agenda, only genuine connection over coffee.",
    icon: "ri-chat-3-line"
  }
];

const features = [
  {
    title: "Age Matching",
    description: "Meet people at a similar stage of life, with stories to share.",
    icon: "ri-user-line"
  },
  {
    title: "Gender Balance",
    description: "We aim for a mix of genders. Some tables may be all women, for a special kind of connection.",
    icon: "ri-team-line"
  },
  {
    title: "Table Size",
    description: "Tables of 4–7, well-sized for conversation.",
    icon: "ri-table-line"
  },
  {
    title: "Interests & Personality",
    description: "Your answers shape your Nova table, so you meet your kind of people.",
    icon: "ri-heart-line"
  }
];

const benefits = [
  {
    title: "Start your week with energy",
    description: "Swap your routine for something refreshing that sets the tone for your Sunday.",
    icon: "ri-sun-line"
  },
  {
    title: "Connect with real people",
    description: "Meet like-minded strangers who bring new ideas and perspectives.",
    icon: "ri-user-heart-line"
  },
  {
    title: "Discover hidden coffee gems",
    description: "Explore cafes and cozy spots you might never find alone.",
    icon: "ri-map-pin-line"
  },
  {
    title: "100% money-back guarantee",
    description: "If you're not satisfied with your Nova, we'll refund your ticket.",
    icon: "ri-shield-check-line"
  }
];

export default function HowItWorksPage() {
  const [showFAQ, setShowFAQ] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const faqs = [
    {
      question: "How does the matching algorithm work?",
      answer: "Our algorithm considers your age, interests, personality traits, and preferences to match you with like-minded people at your table."
    },
    {
      question: "What if I don't connect with anyone at my table?",
      answer: "We offer a 100% money-back guarantee. If you're not satisfied with your experience, we'll refund your ticket."
    },
    {
      question: "How long do the coffee meetups last?",
      answer: "Typically 1.5-2 hours, but you're welcome to stay longer if you're enjoying the conversation!"
    },
    {
      question: "Can I bring a friend?",
      answer: "Our events are designed for meeting new people, so we encourage coming solo. However, you can book separate tickets and we'll try to seat you at nearby tables."
    }
  ];

  const handleQuestionClick = () => {
    setShowFAQ(true);
  };

  const handleStepClick = (stepId: number) => {
    setActiveStep(activeStep === stepId ? null : stepId);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20 pb-20 px-6">
        {/* Header with FAQ Button */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="inline-block px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full mb-4">
              How Nova Works
            </span>
            <h1 className="text-2xl font-bold text-gray-900">
              Find your people in a few steps
            </h1>
          </div>
          <button 
            onClick={handleQuestionClick}
            className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center hover:bg-amber-200 transition-colors"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-question-line text-lg text-amber-700"></i>
            </div>
          </button>
        </div>

        {/* How It Works Section */}
        <section className="mb-12">
          <div className="space-y-6">
            {steps.map((step) => (
              <Card 
                key={step.id} 
                className={`relative cursor-pointer transition-all ${
                  activeStep === step.id ? 'ring-2 ring-amber-200 bg-amber-50' : ''
                }`}
                onClick={() => handleStepClick(step.id)}
              >
                <div className="absolute -top-3 left-6 w-6 h-6 bg-amber-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {step.id}
                </div>
                <div className="flex items-start space-x-4 pt-2">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className={`${step.icon} text-amber-700 text-xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                    {activeStep === step.id && (
                      <div className="mt-3 p-3 bg-white rounded-lg border border-amber-200">
                        <p className="text-sm text-gray-700">
                          {step.id === 1 && "Our quick 5-minute quiz helps us understand your personality, interests, and what you're looking for in new connections."}
                          {step.id === 2 && "Based on your quiz results, we carefully curate tables of 4-7 people who share similar interests and life stages."}
                          {step.id === 3 && "We handle venue booking, table reservations, and all the coordination so you can focus on what matters - connecting."}
                          {step.id === 4 && "Simply show up at the designated time and place. We'll have conversation starters ready if needed!"}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="mt-8">
            <img 
              src="https://readdy.ai/api/search-image?query=People%20sitting%20around%20coffee%20shop%20table%20having%20animated%20conversation%2C%20diverse%20group%20of%20adults%20laughing%20and%20talking%2C%20warm%20lighting%2C%20cozy%20atmosphere%2C%20realistic%20photography%2C%20natural%20candid%20moments%2C%20community%20connection&width=375&height=250&seq=how-it-works&orientation=landscape"
              alt="How Nova Works"
              className="w-full h-48 object-cover rounded-xl"
            />
          </div>
        </section>

        {/* Algorithm Section */}
        <section className="mb-12 bg-gray-50 -mx-6 px-6 py-8">
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full mb-4">
              Our Algorithm
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              How we match you with others
            </h2>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {features.map((feature, index) => (
              <Card key={index}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className={`${feature.icon} text-amber-700 text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full mb-4">
              Why Choose Nova
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Sunday mornings are better with coffee & company
            </h2>
            <p className="text-gray-600 mb-6">
              In a world of endless scrolling, real conversations stand out. Nova makes it easy to share stories, laughter, and fresh perspectives all over one of life's simplest pleasures.
            </p>
          </div>
          
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className={`${benefit.icon} text-gray-600 text-xl`}></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8">
            <img 
              src="https://readdy.ai/api/search-image?query=Cozy%20coffee%20shop%20interior%20with%20warm%20lighting%2C%20comfortable%20seating%20areas%2C%20people%20enjoying%20conversations%2C%20wooden%20furniture%2C%20plants%2C%20welcoming%20atmosphere%2C%20realistic%20photography%2C%20inviting%20community%20space&width=375&height=200&seq=why-choose&orientation=landscape"
              alt="Why Choose Nova"
              className="w-full h-40 object-cover rounded-xl"
            />
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg" 
            fullWidth
            onClick={() => window.REACT_APP_NAVIGATE('/booking')}
          >
            Book your seat
          </Button>
        </div>
      </main>

      {/* FAQ Modal */}
      {showFAQ && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
          <div className="w-full bg-white rounded-t-3xl max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
                <button 
                  onClick={() => setShowFAQ(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>
              
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <Card key={index}>
                    <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                    <p className="text-gray-600 text-sm">{faq.answer}</p>
                  </Card>
                ))}
              </div>
              
              <div className="mt-6">
                <Button 
                  fullWidth 
                  onClick={() => window.REACT_APP_NAVIGATE('/contact')}
                >
                  Still have questions? Contact us
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <TabBar />
    </div>
  );
}
