
import { Header } from '../../components/feature/Header';
import { TabBar } from '../../components/feature/TabBar';
import { HeroSection } from './components/HeroSection';
import { ReviewsSection } from './components/ReviewsSection';
import { StatsSection } from './components/StatsSection';
import { CTASection } from './components/CTASection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-16 pb-16">
        <HeroSection />
        <ReviewsSection />
        <StatsSection />
        <CTASection />
      </main>
      
      <TabBar />
    </div>
  );
}
