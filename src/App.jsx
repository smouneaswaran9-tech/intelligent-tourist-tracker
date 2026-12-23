
import {useEffect,useState} from 'react'
import {Shield,Bell,MapPin,BatteryMedium,Wifi,Play,Siren,RotateCcw,Navigation,CheckCircle2} from 'lucide-react'
export default function App(){
 const [lat,setLat]=useState(13.06293),[lng,setLng]=useState(80.28711),[dist,setDist]=useState(1.24),[sec,setSec]=useState(67),[run,setRun]=useState(false),[sos,setSos]=useState(false)
 useEffect(()=>{const t=setInterval(()=>setSec(s=>s+1),1000);return()=>clearInterval(t)},[])
 useEffect(()=>{if(!run)return;const t=setInterval(()=>{setLat(v=>v+0.00008);setLng(v=>v+0.00005);setDist(v=>+(v+0.03).toFixed(2))},1000);return()=>clearInterval(t)},[run])
 const time=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')
 return <main>
  <header><div className="logo"><Shield/></div><div><h1>INTELLIGENT TOURIST TRACKER</h1><p>Dashboard</p></div><span className="live">● LIVE {time}</span><span className="bell"><Bell/><b>4</b></span></header>
  {sos&&<div className="sos">SOS ALERT SENT — Location shared with emergency contacts <button onClick={()=>setSos(false)}>Close</button></div>}
  <section className="grid">
   <article className="card profile"><div className="score">92<small>AI RISK SCORE</small></div><div><h2>Priya Sharma</h2><p>Tourist ID TT-2026-041</p><p>Chennai day trip</p><strong className="safe">✓ Safe — nalla irukkinga</strong></div>
   <div className="place"><MapPin/> Marina Beach - Current Location<br/><small>{dist} km tracked · Safe Zone</small></div>
   <div className="stats"><span><BatteryMedium/> Battery 78%</span><span><Wifi/> 4G Strong</span></div>
   <div className="buttons"><button onClick={()=>setRun(!run)}><Play/>{run?'Pause movement':'Simulate movement'}</button><button className="red" onClick={()=>setSos(true)}><Siren/>SOS</button><button onClick={()=>{setLat(13.06293);setLng(80.28711);setDist(1.24);setSec(67);setRun(false)}}><RotateCcw/>Reset demo</button></div></article>
   <article className="card"><h3>Live Status</h3><p>📍 Location ping <b>Every 10 seconds</b></p><p>⏱ Session time <b>{time}</b></p><p>🛡 Geofences active <b>4 zones</b></p><p>🔔 Open alerts <b>4</b></p><p>✓ Next check-in <b>Kapaleeshwarar · 11:30 AM</b></p></article>
  </section>
  <section className="card"><h3>Real-Time Location Tracking</h3><div className="coords"><span>Latitude <b>{lat.toFixed(6)}</b></span><span>Longitude <b>{lng.toFixed(6)}</b></span><span>Accuracy <b>±18 m</b></span><span>Status <b>{run?'Moving':'Not started'}</b></span></div>
  <iframe title="Marina Beach map" src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng-0.02}%2C${lat-0.012}%2C${lng+0.02}%2C${lat+0.012}&layer=mapnik&marker=${lat}%2C${lng}`}/>
  <a target="_blank" href={`https://www.bing.com/maps?q=${lat}%2C${lng}`}><Navigation size={16}/> Open live map</a></section>
 </main>
}


