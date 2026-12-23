
import {useEffect,useState} from 'react'
import {Shield,Bell,MapPin,BatteryMedium,Wifi,Play,Siren,RotateCcw,Navigation,User,Radio,LayoutGrid,Map,Bot,Calendar,ShieldAlert,Mic,Users} from 'lucide-react'
export default function App(){
 const [lat,setLat]=useState(13.06293),[lng,setLng]=useState(80.28711),[dist,setDist]=useState(1.24),[sec,setSec]=useState(38),[run,setRun]=useState(false),[sos,setSos]=useState(false)
 useEffect(()=>{const t=setInterval(()=>setSec(s=>s+1),1000);return()=>clearInterval(t)},[])
 useEffect(()=>{if(!run)return;const t=setInterval(()=>{setLat(v=>v+0.00008);setLng(v=>v+0.00005);setDist(v=>+(v+0.03).toFixed(2))},1000);return()=>clearInterval(t)},[run])
 const time=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')
 const reset=()=>{setLat(13.06293);setLng(80.28711);setDist(1.24);setSec(38);setRun(false);setSos(false)}
 return <main>
  <header><div className="logo"><Shield/></div><div className="title"><h1>INTELLIGENT TOURIST TRACKER</h1><p>Dashboard</p></div><span className="live">● LIVE {time}</span><span className="bell"><Bell size={18}/> 4 alerts</span></header>
  {sos&&<div className="sos">🚨 SOS ALERT SENT — Location shared with emergency contacts <button onClick={()=>setSos(false)}>Close</button></div>}
  <section className="grid">
   <article className="card profile">
    <div className="top"><div className="score">92<small>AI RISK SCORE</small></div>
     <div><div className="name"><span className="avatar"><User/></span><div><h2>Priya Sharma</h2><p>Tourist ID TT-2026-041 · Chennai day trip</p></div></div>
     <strong className="safe">Safe — nalla irukkinga</strong>
     <p className="place"><MapPin size={17}/> Marina Beach - Current Location · {dist} km tracked</p>
     <div className="chips"><span>✓ Safe Zone</span><span><BatteryMedium size={16}/> Battery 78%</span><span><Wifi size={16}/> 4G Strong</span></div>
     </div></div>
    <div className="buttons"><button className="blue" onClick={()=>setRun(!run)}><Play size={18}/>{run?'Pause movement':'Simulate movement'}</button><button className="red" onClick={()=>setSos(true)}><Siren size={18}/>SOS</button><button className="white" onClick={reset}><RotateCcw size={18}/>Reset demo</button></div>
   </article>
   <article className="card dark"><h3><Radio size={19}/> Live status</h3>
    <p>Location ping <b>every 10 sec</b></p><p>Session time <b>{time}</b></p><p>Geofences active <b>4 zones</b></p><p>Open alerts <b>4</b></p><p>Next check-in <b>Kapaleeshwarar · 11:30 AM</b></p>
    <a className="mapbtn" target="_blank" href={`https://www.bing.com/maps?q=${lat}%2C${lng}`}>Open live map</a>
   </article>
  </section>
  <section className="card track"><div className="trackhead"><h3>⌖ Real-Time Location Tracking</h3><span className="status">● {run?'Moving':'Not started'}</span></div>
   <div className="coords"><div>LATITUDE<b>{lat.toFixed(6)}</b></div><div>LONGITUDE<b>{lng.toFixed(6)}</b></div><div>ACCURACY<b>±18 m</b></div><div>SPEED<b>{run?'4.2 km/h':'—'}</b></div></div>
   <iframe title="Marina Beach map" src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng-0.02}%2C${lat-0.012}%2C${lng+0.02}%2C${lat+0.012}&layer=mapnik&marker=${lat}%2C${lng}`}/>
  </section>
  <nav><span className="active"><LayoutGrid/>Home</span><span><Map/>Map</span><span onClick={()=>setSos(true)}><Siren/>SOS</span><span><Mic/>Voice</span><span><Users/>Guides</span><span><Bot/>AI</span><span><Calendar/>Trip</span><span className="admin"><ShieldAlert/>Admin<b>4</b></span></nav>
 </main>
}
