import { motion } from 'framer-motion'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import SectionHeading from '../components/common/SectionHeading'
import EventCard from '../components/events/EventCard'
import Terminal from '../components/home/Terminal'
import ServiceStrip from '../components/home/ServiceStrip'
import { Loader, ErrorNotice } from '../components/common/Status'
import useEvents from '../hooks/useEvents'
import { isUpcoming } from '../utils/helpers'

export default function Home() {
  const { events, loading, error, reload } = useEvents()
  const upcoming = events.filter((e) => isUpcoming(e.date)).slice(0, 3)
  return (
    <>
      <section className="bg-hero py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="font-display text-4xl font-bold leading-tight sm:text-6xl">
              We learn cloud by building on it.
            </motion.h1>
            <p className="mt-5 max-w-xl text-lg text-muted">The AWS Student Builder Group at Hindu College of Engineering, Sonipat, is a student-run community for workshops, study groups and hands-on projects.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button to="/join">Join the group</Button><Button to="/events" variant="outline">See events</Button></div>
          </div>
          <Terminal />
        </Container>
      </section>
      <ServiceStrip />
      <section className="pt-16">
        <Container>
          <SectionHeading title="Upcoming events" text="Open to students of all branches and years." />
          {loading ? <Loader /> : error ? <ErrorNotice message={error} onRetry={reload} />
            : upcoming.length ? upcoming.map((e) => <EventCard key={e.id} event={e} />)
            : <p className="border-t border-white/10 py-8 text-muted">No upcoming events right now. Check back soon.</p>}
        </Container>
      </section>
    </>
  )
}