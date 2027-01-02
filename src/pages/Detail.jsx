import Card from '../components/Card.jsx'
import {complaints} from '../data.js'
export default function Detail(){const c=complaints[0];return <main className="mx-auto max-w-3xl px-4 py-10"><h1 className="text-3xl font-bold">Complaint Detail</h1><div className="mt-6"><Card {...c}>{c.desc}<ol className="mt-4 list-decimal space-y-2 pl-5"><li>Complaint raised</li><li>Assigned to IT team</li><li>Technician visit scheduled</li></ol></Card></div></main>}
