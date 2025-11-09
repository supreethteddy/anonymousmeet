
import { useState } from 'react';
import { Card } from '../../../components/base/Card';

const reviews = [
  {
    id: 1,
    text: "It was great. The people I met were lovely and the conversations flowed. Honestly, I walked away feeling positive and glad I showed up.",
    author: "Barbara",
    date: "Sept 21, 2025"
  },
  {
    id: 2,
    text: "Everyone enjoyed the experience, including me. It felt like a relaxed morning, chatting with strangers who quickly didn't feel like strangers at all.",
    author: "Peter",
    date: "Aug 30, 2025"
  },
  {
    id: 3,
    text: "I was amazed how good the group was. They matched exactly what I was hoping for, and it turned into such a positive experience.",
    author: "Sophie",
    date: "Sept 23, 2025"
  },
  {
    id: 4,
    text: "The group of ladies was warm and welcoming. It was nice to try something different, and I left happy I had joined.",
    author: "Marijana",
    date: "Aug 05, 2025"
  },
  {
    id: 5,
    text: "We all stayed for hours chatting and could've stayed longer. The vibe was great and everyone was easy to talk with.",
    author: "Dani",
    date: "Sept 25, 2025"
  }
];

export const ReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };
  
  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };
  
  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="text-center mb-8">
        <span className="inline-block px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full mb-4">
          Reviews
        </span>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          95% of Nova guests say they would attend again
        </h2>
      </div>
      
      <div className="relative">
        <Card className="mb-6">
          <div className="flex items-center mb-3">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
            ))}
          </div>
          <p className="text-gray-700 mb-4 leading-relaxed">
            {reviews[currentIndex].text}
          </p>
          <div className="text-sm text-gray-500">
            <p className="font-medium">{reviews[currentIndex].author} - {reviews[currentIndex].date}</p>
            <p className="flex items-center mt-1">
              <i className="ri-shield-check-line text-green-500 mr-1"></i>
              Verified Nova Customer
            </p>
          </div>
        </Card>
        
        <div className="flex justify-center space-x-3">
          <button
            onClick={prevReview}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
          >
            <i className="ri-arrow-left-s-line"></i>
          </button>
          <button
            onClick={nextReview}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
          >
            <i className="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    </section>
  );
};
