import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChoose from './components/WhyChoose';
import MembershipPlans from './components/MembershipPlans';
import TransformationPrograms from './components/TransformationPrograms';
import Trainers from './components/Trainers';
import FacilityShowcase from './components/FacilityShowcase';
import SuccessStories from './components/SuccessStories';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#050505] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <WhyChoose />
      <MembershipPlans />
      <TransformationPrograms />
      <Trainers />
      <FacilityShowcase />
      <SuccessStories />
      <CTASection />
      <Footer />
    </div>
  );
}