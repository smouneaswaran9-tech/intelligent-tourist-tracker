
import {useEffect,useState} from 'react'
import {Shield,Bell,MapPin,BatteryMedium,Wifi,Play,Siren,RotateCcw,Navigation,User,Radio,LayoutGrid,Map,Bot,Calendar,ShieldAlert,Mic,Users} from 'lucide-react'
export default function App(){
 const [lat,setLat]=useState(13.06293),[lng,setLng]=useState(80.28711),[dist,setDist]=useState(1.24),[sec,setSec]=useState(38),[run,setRun]=useState(false),[sos,setSos]=useState(false),[tab,setTab]=useState('Home'),[msg,setMsg]=useState(''),[alertMsg,setAlertMsg]=useState(''),[tab,setTab]=useState('Home'),[msg,setMsg]=useState(''),[alertMsg,setAlertMsg]=useState('')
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

  {alertMsg&&<div className="sos">⚠️ {alertMsg} <button onClick={()=>setAlertMsg('')}>Close</button></div>}
  <section className="grid">
   <article className="card"><h3>🎙 Voice Translator</h3><p>English → Tamil</p>
    <div className="buttons"><button className="blue" onClick={()=>setMsg('Vanakkam! Neenga eppadi irukkinga?')}>▶ Speak</button><button className="white" onClick={()=>setMsg('')}>Clear</button></div>
    {msg&&<p><b>{msg}</b></p>}
    <p>Quick phrases:</p><div className="chips"><span onClick={()=>setMsg('Enakku udhavi venum')}>I need help</span><span onClick={()=>setMsg('Hospital enga irukku?')}>Where is hospital?</span><span onClick={()=>setMsg('Evlo selavu aagum?')}>How much?</span></div>
   </article>
   <article className="card"><h3>👥 Tour Guides</h3>
    <p><b>Arun Kumar</b> · Marina Beach · ★ 4.9 <button className="blue" onClick={()=>setAlertMsg('Arun Kumar booked! Guide varuvaaru.')}>Book</button></p>
    <p><b>Divya R</b> · Kapaleeshwarar · ★ 4.8 <button className="blue" onClick={()=>setAlertMsg('Divya R booked! Guide varuvaanga.')}>Book</button></p>
    <p><b>Karthik S</b> · San Thome · ★ 4.7 <button className="blue" onClick={()=>setAlertMsg('Karthik S booked! Guide varuvaaru.')}>Book</button></p>
   </article>
  </section>
  <section className="grid">
   <article className="card"><h3>🧭 My Guide</h3><p><b>Arun Kumar</b> · Your guide today</p><p>📍 Marina Beach · 0.4 km away</p>
    <div className="buttons"><button className="blue" onClick={()=>setAlertMsg('Guide-ku call pogudhu...')}>📞 Call guide</button><button className="white" onClick={()=>setAlertMsg('Guide-ku message anuppiyachu')}>💬 Message</button></div>
   </article>
   <article className="card"><h3>⚡ Demo simulations — viva-la kaatta</h3><p>Oru button press panna safety score drop aagum, admin feed-la alert varum.</p>
    <div className="buttons">
     <button className="white" onClick={()=>setAlertMsg('🚧 ENTER DANGER ZONE! Score 92 → 45. Admin alert sent.')}>🚧 Enter Danger Zone</button>
     <button className="white" onClick={()=>setAlertMsg('🧭 ROUTE DEVIATION! Score 92 → 68. Admin alert sent.')}>🧭 Route Deviation</button>
     <button className="white" onClick={()=>setAlertMsg('🔋 LOW BATTERY! Battery 15%. Last location save aayiduchu.')}>🔋 Low Battery</button>
     <button className="white" onClick={()=>setAlertMsg('⏰ MISSED CHECK-IN! Kapaleeshwarar check-in varala.')}>⏰ Missed Check-in</button>
     <button className="white" onClick={()=>setAlertMsg('🔴 UNUSUAL STOP (AI)! 20 mins orey edathula nikkinga.')}>🔴 Unusual Stop (AI)</button>
     <button className="red" onClick={()=>setSos(true)}>🆘 SOS Triggered</button>
    </div>
   </article>
  </section>

  <section className="card"><h3>✨ New Features Added</h3>
   <div className="grid">
    <article className="card"><h3>1 · 📡 Real-Time GPS Tracking</h3><p>Start Live Tracking press panna phone GPS-la irundhu live lat/long, accuracy, speed varum. GPS illana Marina Beach simulation mode.</p></article>
    <article className="card"><h3>2 · 🔋 Last Known Location on Phone Switch Off</h3><p>Phone off aana GPS varadhu — adhanala last known location auto-save aagi admin-ku theriyum, phone on aana sync aagum.</p></article>
   </div>
  </section>
  {tab!=='Home'&&<section className="card"><h3>{tab}</h3>
   {tab==='Map'&&<p>Priya Sharma · Marina Beach · {lat.toFixed(6)}, {lng.toFixed(6)}</p>}
   {tab==='Voice'&&<p>Mela Voice Translator use pannunga 🎙</p>}
   {tab==='Guides'&&<p>Mela Tour Guides-la guide book pannunga 👥</p>}
   {tab==='AI'&&<p>🤖 AI Risk Score 92 · Safe zone · Next: Kapaleeshwarar 11:30 AM</p>}
   {tab==='Trip'&&<p>✓ Marina Beach 9 AM · ◉ Kapaleeshwarar 11:30 AM · ○ San Thome 2 PM · ○ Museum 4 PM</p>}
   {tab==='Admin'&&<p>🛡 Open alerts 4 · Geofences 4 zones · Tourist Safe · Last ping {time}</p>}
  </section>}

  {alertMsg&&<div className="sos">⚠️ {alertMsg} <button onClick={()=>setAlertMsg('')}>Close</button></div>}
  <section className="grid">
   <article className="card"><h3>🎙 Voice Translator</h3><p>English → Tamil</p>
    <div className="buttons"><button className="blue" onClick={()=>setMsg('Vanakkam! Neenga eppadi irukkinga?')}>▶ Speak</button><button className="white" onClick={()=>setMsg('')}>Clear</button></div>
    {msg&&<p><b>{msg}</b></p>}
    <div className="chips"><span onClick={()=>setMsg('Enakku udhavi venum')}>I need help</span><span onClick={()=>setMsg('Hospital enga irukku?')}>Where is hospital?</span><span onClick={()=>setMsg('Evlo selavu aagum?')}>How much?</span></div>
   </article>
   <article className="card"><h3>👥 Tour Guides</h3>
    <p><b>Arun Kumar</b> · Marina Beach · ★ 4.9 <button className="blue" onClick={()=>setAlertMsg('Arun Kumar booked!')}>Book</button></p>
    <p><b>Divya R</b> · Kapaleeshwarar · ★ 4.8 <button className="blue" onClick={()=>setAlertMsg('Divya R booked!')}>Book</button></p>
    <p><b>Karthik S</b> · San Thome · ★ 4.7 <button className="blue" onClick={()=>setAlertMsg('Karthik S booked!')}>Book</button></p>
   </article>
  </section>
  <section className="grid">
   <article className="card"><h3>🧭 My Guide</h3><p><b>Arun Kumar</b> · Your guide today</p><p>📍 Marina Beach · 0.4 km away</p>
    <div className="buttons"><button className="blue" onClick={()=>setAlertMsg('Guide-ku call pogudhu...')}>📞 Call guide</button><button className="white" onClick={()=>setAlertMsg('Guide-ku message anuppiyachu')}>💬 Message</button></div>
   </article>
   <article className="card"><h3>⚡ Demo simulations — viva-la kaatta</h3><p>Oru button press panna safety score drop aagum, admin feed-la alert varum.</p>
    <div className="buttons">
     <button className="white" onClick={()=>setAlertMsg('🚧 ENTER DANGER ZONE! Score 92 → 45.')}>🚧 Enter Danger Zone</button>
     <button className="white" onClick={()=>setAlertMsg('🧭 ROUTE DEVIATION! Score 92 → 68.')}>🧭 Route Deviation</button>
     <button className="white" onClick={()=>setAlertMsg('🔋 LOW BATTERY! Battery 15%.')}>🔋 Low Battery</button>
     <button className="white" onClick={()=>setAlertMsg('⏰ MISSED CHECK-IN! Kapaleeshwarar check-in varala.')}>⏰ Missed Check-in</button>
     <button className="white" onClick={()=>setAlertMsg('🔴 UNUSUAL STOP (AI)! 20 mins orey edathula nikkinga.')}>🔴 Unusual Stop (AI)</button>
     <button className="red" onClick={()=>setSos(true)}>🆘 SOS Triggered</button>
    </div>
   </article>
  </section>
  <section className="card"><h3>✨ New Features Added</h3>
   <div className="grid">
    <article className="card"><h3>1 · 📡 Real-Time GPS Tracking</h3><p>Start Live Tracking press panna phone GPS-la irundhu live lat/long, accuracy, speed varum. GPS illana Marina Beach simulation mode.</p></article>
    <article className="card"><h3>2 · 🔋 Last Known Location on Phone Switch Off</h3><p>Phone off aana GPS varadhu — last known location auto-save aagi admin-ku theriyum, phone on aana sync aagum.</p></article>
    <article className="card"><h3>9 · Safe Route Suggestion</h3><p>Fastest route vida safest route-a compare panni kaattum.</p><button className="blue" onClick={()=>setAlertMsg('🧭 Safest route: Beach Road vazhiya ponga. 12 mins, safe score 94.')}>Show safe route</button></article>
    <article className="card"><h3>10 · Anomaly Detection</h3><p>Romba neram ore edathula stop / route deviation kandupidikkum.</p><button className="blue" onClick={()=>setAlertMsg('🔴 Anomaly check: Ippo ellame normal. Stop time 3 mins.')}>Check anomaly</button></article>
    <article className="card"><h3>11 · AI Chat Assistant</h3><p>Tourist kelvi-ku preset smart answers, Tanglish friendly.</p><button className="blue" onClick={()=>setAlertMsg('🤖 AI: Marina Beach safe. Crowd normal. Kapaleeshwarar 11:30-ku kelambunga.')}>Ask AI</button></article>
    <article className="card"><h3>12 · Fake Call + 3-sec SOS Hold</h3><p>Accidental press avoid panna hold, escape-ku fake call.</p><div className="buttons"><button className="white" onClick={()=>setAlertMsg('📞 Fake call varudhu... Amma calling')}>Fake call</button><button className="red" onClick={()=>setAlertMsg('🆘 SOS button-a 3 seconds hold pannunga')}>Hold SOS</button></div></article>
    <article className="card"><h3>13 · Missed Check-in Escalation</h3><p>Check-in miss aana admin-ku auto alert pogum.</p><button className="blue" onClick={()=>setAlertMsg('⏰ Check-in miss aana admin + guide-ku auto alert pogum.')}>Test escalation</button></article>
   </div>
   <button className="blue" onClick={()=>{setTab('AI');setAlertMsg('🤖 AI features ready! Mela Ask AI press pannunga.')}}>Try AI features →</button>
  </section>
  {tab!=='Home'&&<section className="card"><h3>{tab}</h3>
   {tab==='Map'&&<p>Priya Sharma · Marina Beach · {lat.toFixed(6)}, {lng.toFixed(6)}</p>}
   {tab==='Voice'&&<p>Mela Voice Translator use pannunga 🎙</p>}
   {tab==='Guides'&&<p>Mela Tour Guides-la guide book pannunga 👥</p>}
   {tab==='AI'&&<p>🤖 AI Risk Score 92 · Safe zone · Next: Kapaleeshwarar 11:30 AM</p>}
   {tab==='Trip'&&<p>✓ Marina Beach 9 AM · ◉ Kapaleeshwarar 11:30 AM · ○ San Thome 2 PM · ○ Museum 4 PM</p>}
   {tab==='Admin'&&<p>🛡 Open alerts 4 · Geofences 4 zones · Tourist Safe · Last ping {time}</p>}
  </section>}
  <nav><span className={tab==='Home'?'active':''} onClick={()=>setTab('Home')}><LayoutGrid/>Home</span><span className={tab==='Map'?'active':''} onClick={()=>setTab('Map')}><Map/>Map</span><span onClick={()=>setSos(true)}><Siren/>SOS</span><span className={tab==='Voice'?'active':''} onClick={()=>setTab('Voice')}><Mic/>Voice</span><span className={tab==='Guides'?'active':''} onClick={()=>setTab('Guides')}><Users/>Guides</span><span className={tab==='AI'?'active':''} onClick={()=>setTab('AI')}><Bot/>AI</span><span className={tab==='Trip'?'active':''} onClick={()=>setTab('Trip')}><Calendar/>Trip</span><span className={'admin '+(tab==='Admin'?'active':'')} onClick={()=>setTab('Admin')}><ShieldAlert/>Admin<b>4</b></span></nav>
 </main>
}
