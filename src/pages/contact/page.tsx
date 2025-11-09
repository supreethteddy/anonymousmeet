
import { useState } from 'react';
import { Header } from '../../components/feature/Header';
import { TabBar } from '../../components/feature/TabBar';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://readdy.ai/api/form/d48cairhnd8fvojd2tg0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData).toString()
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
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
              Thank you for reaching out!
            </h1>
            <p className="text-gray-600 mb-6">
              We'll get back to you as soon as possible.
            </p>
            <Button onClick={() => setIsSubmitted(false)}>
              Send another message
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
        {/* Header */}
        <section className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-gray-600">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </section>

        {/* Contact Info */}
        <section className="grid grid-cols-1 gap-4 mb-8">
          <Card>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <i className="ri-mail-line text-amber-700 text-xl"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Email</h3>
                <p className="text-gray-600 text-sm">hello@novaconnect.com</p>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <i className="ri-map-pin-line text-amber-700 text-xl"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Location</h3>
                <p className="text-gray-600 text-sm">Houston, Texas</p>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <i className="ri-time-line text-amber-700 text-xl"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Response Time</h3>
                <p className="text-gray-600 text-sm">Within 24 hours</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Contact Form */}
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Send us a message</h2>
          
          <form onSubmit={handleSubmit} data-readdy-form>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Enter your name"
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
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                  placeholder="Tell us how we can help you..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.message.length}/500 characters
                </p>
              </div>
              
              <Button 
                type="submit" 
                fullWidth 
                disabled={isSubmitting || formData.message.length > 500}
                className={isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </div>
          </form>
        </Card>

        {/* FAQ Section */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            <Card>
              <h3 className="font-semibold text-gray-900 mb-2">How does Nova work?</h3>
              <p className="text-gray-600 text-sm">
                Take our personality quiz, get matched with like-minded people, and join a coffee meetup every Sunday. We handle all the logistics!
              </p>
            </Card>
            
            <Card>
              <h3 className="font-semibold text-gray-900 mb-2">What if I can't make it after booking?</h3>
              <p className="text-gray-600 text-sm">
                You can cancel up to 24 hours before the event for a full refund. We understand plans change!
              </p>
            </Card>
            
            <Card>
              <h3 className="font-semibold text-gray-900 mb-2">How long do the coffee meetings last?</h3>
              <p className="text-gray-600 text-sm">
                Typically 1-2 hours, but many groups stay longer because they're having such a great time!
              </p>
            </Card>
          </div>
        </section>
      </main>
      
      <TabBar />
    </div>
  );
}
