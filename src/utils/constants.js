export const BRANCHES = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'Other']
export const YEARS = ['1st year', '2nd year', '3rd year', '4th year']
export const INTERESTS = ['Cloud basics', 'Serverless', 'DevOps', 'Data and AI', 'Security', 'Certifications']
// Full class names so Tailwind can detect them
const SKY = { text: 'text-sky', bg: 'bg-sky', border: 'border-l-sky' }
const AWS = { text: 'text-aws', bg: 'bg-aws', border: 'border-l-aws' }
const GREEN = { text: 'text-emerald-400', bg: 'bg-emerald-400', border: 'border-l-emerald-400' }
const VIOLET = { text: 'text-violet-400', bg: 'bg-violet-400', border: 'border-l-violet-400' }
const CATEGORY_STYLES = { Workshop: SKY, Hackathon: AWS, 'Study Group': GREEN, 'Web App': SKY, Serverless: VIOLET }
export const getCategoryStyle = (c) => CATEGORY_STYLES[c] || AWS