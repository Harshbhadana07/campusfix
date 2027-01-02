import Hero from '../components/Hero.jsx'
import Card from '../components/Card.jsx'
import {complaints} from '../data.js'
export default function Home({setPage}){return <><Hero setPage={setPage}/><main className="mx-auto max-w-6xl px-4 py-10"><h2 className="text-2xl font-bold">Recent complaints</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{complaints.map(c=><Card key={c.id} {...c}>{c.desc}</Card>)}</div></main></>}
