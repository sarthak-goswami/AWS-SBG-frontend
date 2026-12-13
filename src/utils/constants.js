export const BRANCHES = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'Other']
export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year']
export const INTERESTS = ['Cloud basics', 'Serverless', 'DevOps', 'Data and AI', 'Security', 'Certifications']
// Full class names so Tailwind can detect them
const SKY = { text: 'text-sky', bg: 'bg-sky', border: 'border-l-sky' }
const AWS = { text: 'text-aws', bg: 'bg-aws', border: 'border-l-aws' }
const GREEN = { text: 'text-emerald-400', bg: 'bg-emerald-400', border: 'border-l-emerald-400' }
const VIOLET = { text: 'text-violet-400', bg: 'bg-violet-400', border: 'border-l-violet-400' }
const CATEGORY_STYLES = { Workshop: SKY, Hackathon: AWS, 'Study Group': GREEN, 'Web App': SKY, Serverless: VIOLET }
export const getCategoryStyle = (c) => CATEGORY_STYLES[c] || AWS
export const EVENT_CATEGORIES = ['Workshop', 'Hackathon', 'Study Group', 'Webinar', 'Meetup', 'Other']
export const PROJECT_CATEGORIES = ['Web App', 'Mobile App', 'Serverless', 'Data and AI', 'DevOps', 'Other']
// UI gating only: the backend is what actually enforces these roles
export const EVENT_STAFF = ['event_manager', 'admin', 'super_admin']
export const PROJECT_REVIEWERS = ['project_manager', 'admin', 'super_admin']
