
import { Header } from '../../components/feature/Header';
import { TabBar } from '../../components/feature/TabBar';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';

const allReviews = [
  {
    id: 1,
    text: "It was great. The people I met were lovely and the conversations flowed. Honestly, I walked away feeling positive and glad I showed up.",
    author: "Barbara",
    date: "Sept 21, 2025",
    rating: 5
  },
  {
    id: 2,
    text: "Everyone enjoyed the experience, including me. It felt like a relaxed morning, chatting with strangers who quickly didn't feel like strangers at all.",
    author: "Peter",
    date: "Aug 30, 2025",
    rating: 5
  },
  {
    id: 3,
    text: "I was amazed how good the group was. They matched exactly what I was hoping for, and it turned into such a positive experience.",
    author: "Sophie",
    date: "Sept 23, 2025",
    rating: 5
  },
  {
    id: 4,
    text: "The group of ladies was warm and welcoming. It was nice to try something different, and I left happy I had joined.",
    author: "Marijana",
    date: "Aug 05, 2025",
    rating: 5
  },
  {
    id: 5,
    text: "We all stayed for hours chatting and could've stayed longer. The vibe was great and everyone was easy to talk with.",
    author: "Dani",
    date: "Sept 25, 2025",
    rating: 5
  },
  {
    id: 6,
    text: "Nothing needed changing - it was perfect. Friendly faces, good energy, and simple conversation that left me smiling the whole way home.",
    author: "Guzel",
    date: "Aug 29, 2025",
    rating: 5
  },
  {
    id: 7,
    text: "I thought it was great. I loved that it was just coffee, not a full meal, and the time worked perfectly for me.",
    author: "Michele",
    date: "Sept 17, 2025",
    rating: 5
  },
  {
    id: 8,
    text: "I liked the whole experience. The group was balanced, the cafe worked well and I left feeling connected in a really simple way.",
    author: "Jacinta",
    date: "Sept 25, 2025",
    rating: 5
  },
  {
    id: 9,
    text: "The group was good to chat with. Even though the cafe was noisy, the people made it worthwhile and I left glad I went.",
    author: "Stanley",
    date: "Sept 01, 2025",
    rating: 5
  }
];

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20 pb-20 px-6">
        {/* Header Section */}
        <section className="text-center mb-8">
          <span className="inline-block px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full mb-4">
            Reviews
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            95% of Nova guests say they would attend again
          </h1>
          
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-1 mr-3">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="ri-star-fill text-yellow-400 text-lg"></i>
              ))}
            </div>
            <span className="text-gray-600">3,000+ customer reviews</span>
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-3 gap-4 mb-8">
          <Card className="text-center" padding="sm">
            <h3 className="text-2xl font-bold text-amber-700 mb-1">95%</h3>
            <p className="text-xs text-gray-600">Would attend again</p>
          </Card>
          <Card className="text-center" padding="sm">
            <h3 className="text-2xl font-bold text-amber-700 mb-1">4.9</h3>
            <p className="text-xs text-gray-600">Average rating</p>
          </Card>
          <Card className="text-center" padding="sm">
            <h3 className="text-2xl font-bold text-amber-700 mb-1">3K+</h3>
            <p className="text-xs text-gray-600">Total reviews</p>
          </Card>
        </section>

        {/* Reviews List */}
        <section className="space-y-4 mb-8">
          {allReviews.map((review) => (
            <Card key={review.id}>
              <div className="flex items-center mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {review.text}
              </p>
              <div className="text-sm text-gray-500">
                <p className="font-medium">{review.author} - {review.date}</p>
                <p className="flex items-center mt-1">
                  <i className="ri-shield-check-line text-green-500 mr-1"></i>
                  Verified Nova Customer
                </p>
              </div>
            </Card>
          ))}
        </section>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" fullWidth>
            Join the conversation
          </Button>
        </div>
      </main>
      
      <TabBar />
    </div>
  );
}
