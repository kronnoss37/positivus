import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import CaseStudies from '@/components/sections/CaseStudies'
import WorkingProcess from '@/components/sections/WorkingProcess'
import Team from '@/components/sections/Team'
import Reviews from '@/components/sections/Reviews'
import ContactUs from '@/components/sections/ContactsUs'

const Main = () => {
  return (
    <main>
      <Hero />
      <Services />
      <CaseStudies />
      <WorkingProcess />
      <Team />
      <Reviews />
      <ContactUs />
    </main>
  )
}

export default Main
