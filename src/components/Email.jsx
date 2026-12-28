import { company } from '../data/company.js'

// Lets a long address wrap before the @ instead of mid-word.
export default function Email() {
  const [user, host] = company.email.split('@')
  return (
    <a className="break" href={`mailto:${company.email}`}>
      {user}
      <wbr />@{host}
    </a>
  )
}
