import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HeroSection from './sections/HeroSection.jsx'
import StorySection from './sections/StorySection.jsx'
import ExperienceSection from './sections/ExperienceSection.jsx'
import ProjectsSection from './sections/ProjectsSection.jsx'
import ContactSection from './sections/ContactSection.jsx'

export default function App() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,163,63,0.16),_transparent_24%),radial-gradient(circle_at_85%_10%,_rgba(102,227,255,0.12),_transparent_18%),linear-gradient(180deg,_#101015_0%,_#07070a_100%)] text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        <Header />
        <HeroSection />
        <StorySection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  )
}
