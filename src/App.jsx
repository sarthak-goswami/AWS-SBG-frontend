import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Projects from './pages/Projects'
import Team from './pages/Team'
import JoinUs from './pages/JoinUs'
import Login from './pages/Login'
import CreateEvent from './pages/CreateEvent'
import CreateProject from './pages/CreateProject'
import MyRegistrations from './pages/MyRegistrations'
import EventParticipants from './pages/EventParticipants'
import RequireAuth from './components/auth/RequireAuth'
import { EVENT_STAFF } from './utils/constants'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="events/new" element={<RequireAuth roles={EVENT_STAFF} deniedMessage="Only event managers and admins can create events."><CreateEvent /></RequireAuth>} />
        <Route path="events/:id" element={<EventDetails />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/new" element={<RequireAuth><CreateProject /></RequireAuth>} />
        <Route path="team" element={<Team />} />
        <Route path="join" element={<JoinUs />} />
        <Route path="login" element={<Login />} />
        <Route path="my-registrations" element={<RequireAuth><MyRegistrations /></RequireAuth>} />
        <Route
          path="events/:id/participants"
          element={
            <RequireAuth roles={EVENT_STAFF}>
              <EventParticipants />
            </RequireAuth>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
