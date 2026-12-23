
import {useEffect,useState} from 'react'
import {Shield,Bell,MapPin,BatteryMedium,Wifi,Play,Siren,RotateCcw,Navigation,User,Radio,LayoutGrid,Map,Bot,Calendar,ShieldAlert,Mic,Users} from 'lucide-react'
export default function App(){
 const [lat,setLat]=useState(13.06293),[lng,setLng]=useState(80.28711),[dist,setDist]=useState(1.24),[sec,setSec]=useState(38),[run,setRun]=useState(false),[sos,setSos]=useState(false),[tab,setTab]=useState('Home')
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

  {tab!=='Home'&&<section className="card panel">
   {tab==='Map'&&<><h3>🗺 Live Map</h3><p>Priya Sharma ippo <b>Marina Beach</b>-la irukkinga.</p><p>Latitude <b>{lat.toFixed(6)}</b> · Longitude <b>{lng.toFixed(6)}</b></p><a className="mapbtn" target="_blank" href={`https://www.bing.com/maps?q=${lat}%2C${lng}`}>Open live map</a></>}
   {tab==='Voice'&&<><h3>🎙 Voice Help</h3><p>Emergency-na keela button press panni pesunga.</p><button className="blue" onClick={()=>alert('Voice help start aayiduchu. Pesunga...')}>Start voice</button></>}
   {tab==='Guides'&&<><h3>👥 Nearby Guides</h3><p><b>Arun Kumar</b> · Marina Beach · 0.4 km · ★ 4.9</p><p><b>Divya R</b> · Kapaleeshwarar Temple · 1.2 km · ★ 4.8</p><p><b>Karthik S</b> · San Thome · 1.8 km · ★ 4.7</p></>}
   {tab==='AI'&&<><h3>🤖 AI Safety Assistant</h3><p>Unga AI Risk Score <b>92</b>. Neenga safe zone-la irukkinga.</p><p>Next check-in: <b>Kapaleeshwarar · 11:30 AM</b></p><button className="blue" onClick={()=>alert('AI: Marina Beach safe. Crowd normal. Water kudinga, shade-la rest edunga.')}>Ask AI</button></>}
   {tab==='Trip'&&<><h3>🗓 Chennai Day Trip</h3><p>✓ Marina Beach · 9:00 AM</p><p>◉ Kapaleeshwarar Temple · 11:30 AM</p><p>○ San Thome Basilica · 2:00 PM</p><p>○ Government Museum · 4:00 PM</p></>}
   {tab==='Admin'&&<><h3>🛡 Admin Alerts</h3><p>🔔 Open alerts <b>4</b></p><p>Geofences active <b>4 zones</b></p><p>Tourist status <b>Safe</b></p><p>Last ping <b>{time}</b></p></>}
  </section>}
  <nav><span className={tab==='Home'?'active':''} onClick={()=>setTab('Home')}><LayoutGrid/>Home</span><span className={tab==='Map'?'active':''} onClick={()=>setTab('Map')}><Map/>Map</span><span onClick={()=>setSos(true)}><Siren/>SOS</span><span className={tab==='Voice'?'active':''} onClick={()=>setTab('Voice')}><Mic/>Voice</span><span className={tab==='Guides'?'active':''} onClick={()=>setTab('Guides')}><Users/>Guides</span><span className={tab==='AI'?'active':''} onClick={()=>setTab('AI')}><Bot/>AI</span><span className={tab==='Trip'?'active':''} onClick={()=>setTab('Trip')}><Calendar/>Trip</span><span className={'admin '+(tab==='Admin'?'active':'')} onClick={()=>setTab('Admin')}><ShieldAlert/>Admin<b>4</b></span></nav>
 </main>
}
