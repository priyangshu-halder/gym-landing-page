import './App.css'
import Navbar from './components/common/NavBar'
import Hero from './components/pages/Hero'
import ScrollReveal from './components/ui/ScrollReveal'
import ScheduleSection from './components/pages/ScheduleSection'
import CoachesCinematic from './components/pages/CoachesCinematic'
import PricingSection from './components/pages/PricingSection'
import GallerySection from './components/pages/GalarySection'
import Footer from './components/layout/Footer'

import bgImg from "./assets/Hero.png"
import trainerImg from "./assets/Trainer.png"

function App() {
  const scheduleData = [
    {
      name: "Inferno HIIT",
      type: "HIIT",
      day: "Monday",
      time: "6:00 AM",
      duration: "45 min",
      trainer: "Arjun Mehta",
      spots: 3,
    },
    {
      name: "Power Yoga Flow",
      type: "Yoga",
      day: "Monday",
      time: "8:00 AM",
      duration: "60 min",
      trainer: "Priya Nair",
      spots: 8,
    },
    {
      name: "Beast Mode Strength",
      type: "Strength",
      day: "Tuesday",
      time: "7:00 AM",
      duration: "50 min",
      trainer: "Vikram Singh",
      spots: 1,
    },
  ];
  const plans = [
    {
      title: "Starter",
      price: 1499,
      features: [
        "Access to gym floor",
        "2 group classes/week",
        "Locker access",
        "Basic fitness assessment",
      ],
    },
    {
      title: "Pro",
      price: 2499,
      highlight: true,
      features: [
        "Unlimited group classes",
        "1 personal training session/mo",
        "Nutrition guide",
        "App access",
        "Towel service",
      ],
    },
    {
      title: "Elite",
      price: 3999,
      features: [
        "All Pro features",
        "Unlimited personal training",
        "Priority booking",
        "Recovery suite access",
        "Branded gear kit",
        "Guest passes (2/mo)",
      ],
    },
  ];
  return (
    <>
      <Navbar
        links={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
          { name: "Plans", href: "/pricing" },
          { name: "Trainers", href: "/pricing" },
          { name: "Gallery", href: "/pricing" },
          { name: "Schedule", href: "/pricing" },
          
        ]}
      />
      <div className="relative">
        <div className="fixed inset-0 -z-10">
          <img
            src={bgImg}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>

          {/* Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[40px_40px]"></div>
        </div>
        <Hero
          heading="UNLEASH YOUR INNER BEAST"
          subHeading="Join 2,000+ members transforming their lives at FitFiesta"
          paragraph="Train harder. Get stronger. Become unstoppable."
          // backgroundImg={bgImg}
          firstButtonText="Book a Class"
          secondButtonText="Explore Plans"
        />

        <ScrollReveal  />
      </div>
      <ScheduleSection
        title="WEEKLY CLASS SCHEDULE"
        subtitle="From sunrise yoga to evening HIIT, find your perfect session."
        backgroundImg={trainerImg}
        glassColor="bg-slate-900/60"
        data={scheduleData}
      />
      <CoachesCinematic
        coaches={[
          {
            initials: "AM",
            name: "Arjun Mehta",
            type: "HIIT",
            desc: "Former national-level sprinter turned HIIT specialist.",
          },
          {
            initials: "DS",
            name: "Deepa Sharma",
            type: "HIIT",
            desc: "Certified MetCon coach with 8 years experience.",
          },
          {
            initials: "PN",
            name: "Priya Nair",
            type: "Yoga",
            desc: "Blends power with peace for transformation.",
          },
        ]}
      />
      <PricingSection backgroundImg={bgImg} plans={plans}/>
      <GallerySection
        title="INSIDE FITFIESTA"
        subtitle="Take a look at where the magic happens."
        images={[
          { src: bgImg, title: "Weight Room" },
          { src: bgImg, title: "Cardio Zone", large: true },
          { src: bgImg, title: "Group Classes" },
          { src: bgImg, title: "Strength Area" },
          { src: bgImg, title: "Yoga Studio" },
        ]}
      />
      <Footer
        links={[
          { name: "Home", href: "/" },
          { name: "Schedule", href: "/schedule" },
          { name: "Trainers", href: "/trainers" },
          { name: "Plans", href: "/plans" },
          { name: "Gallery", href: "/gallery" },
        ]}
        socials={[
          { name: "Instagram", href: "#" },
          { name: "YouTube", href: "#" },
          { name: "X", href: "#" },
        ]}
      />
    </>
  )
}

export default App
