import Seo from '../components/common/Seo'
import HeroSection from '../components/home/HeroSection'
import ServicesPreview from '../components/home/ServicesPreview'
import StatsSection from '../components/home/StatsSection'
import TestimonialsPreview from '../components/home/TestimonialsPreview'

const HomePage = () => (
  <>
    <Seo title="Home" description="Cinematic luxury photography and creative media studio." />
    <HeroSection />
    <StatsSection />
    <ServicesPreview />
    <TestimonialsPreview />
  </>
)

export default HomePage
