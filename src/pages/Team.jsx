import { useState } from 'react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import TeamCard from '../components/team/TeamCard'
import { initialTeam } from '../data/team'
// import pratishtha from "../../imaages/pratishtha.jpeg"
// import naksh from "../../imaages/naksh.jpeg"
// import saksham from "../../imaages/saksham.jpeg"
// import shivam from "../../imaages/shivam.jpeg"
// import sarthak from "../../imaages/sarthak.jpeg"
export default function Team() {
  const [team] = useState(initialTeam)
  const groups = [...new Set(team.map((m) => m.group))]
  return (
    <Container className="py-12">
      <SectionHeading title="Team" text="The students and faculty who run the group." />
      <div className="grid gap-10 md:grid-cols-2">
        {groups.map((g) => (
          <section key={g}><h2 className="mb-2 font-display text-lg font-bold">{g}</h2>
            <ul>{team.filter((m) => m.group === g).map((m) => <TeamCard key={m.id} member={m} />)}</ul></section>
        ))}
      </div>
    </Container>
  )
}
