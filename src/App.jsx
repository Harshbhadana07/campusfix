import {useState} from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Report from './pages/Report.jsx'
import Detail from './pages/Detail.jsx'
export default function App(){const [page,setPage]=useState('home');return <div className="flex min-h-screen flex-col"><Navbar page={page} setPage={setPage}/><div className="flex-1">{page==='home'&&<Home setPage={setPage}/>}{page==='dashboard'&&<Dashboard setPage={setPage}/>}{page==='report'&&<Report/>}{page==='detail'&&<Detail/>}</div><Footer/></div>}
