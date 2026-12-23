
import {useEffect,useState} from 'react'
import {Shield,Bell,MapPin,BatteryMedium,Wifi,Play,Siren,RotateCcw,Navigation,User,Radio,LayoutGrid,Map,Bot,Calendar,ShieldAlert,Mic,Users} from 'lucide-react'

const SB_URL='https://pbaxiguamssbpuwtcdfq.supabase.co'
const SB_KEY='sb_publishable_sIzZuPg7ZFDuULBpIOYzyw_IdSh9e6K'
const sb=(path,opts={})=>fetch(SB_URL+'/rest/v1/'+path,{...opts,headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json',...(opts.headers||{})}})
const sbInsert=(table,row)=>sb(table,{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(row)}).catch(()=>{})
export default function App(){
 const [lat,setLat]=useState(13.06293),[lng,setLng]=useState(80.28711),[dist,setDist]=useState(1.24),[sec,setSec]=useState(38),[run,setRun]=useState(false),[sos,setSos]=useState(false),[tab,setTab]=useState('Home'),[msg,setMsg]=useState(''),[alertMsg,setAlertMsg]=useState(''),[aiOpen,setAiOpen]=useState(false),[aiMsg,setAiMsg]=useState(''),[backend,setBackend]=useState('Connecting...'),[dbGuides,setDbGuides]=useState([])
 useEffect(()=>{const t=setInterval(()=>setSec(s=>s+1),1000);return()=>clearInterval(t)},[])
 useEffect(()=>{sb('guides?select=*').then(r=>r.json()).then(d=>{if(Array.isArray(d)){setDbGuides(d);setBackend('● Backend Connected (Supabase)')}else setBackend('Backend error')}).catch(()=>setBackend('Backend offline'))},[])
 const sendSOS=()=>{setSos(true);sbInsert('alerts',{tourist_name:'Priya Sharma',alert_type:'SOS',message:'SOS at '+lat.toFixed(6)+','+lng.toFixed(6)})}
 useEffect(()=>{if(!run)return;const t=setInterval(()=>{setLat(v=>v+0.00008);setLng(v=>v+0.00005);setDist(v=>+(v+0.03).toFixed(2))},1000);return()=>clearInterval(t)},[run])
 const time=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')
 const reset=()=>{setLat(13.06293);setLng(80.28711);setDist(1.24);setSec(38);setRun(false);setSos(false)}
 return <main>
  <header><div className="logo"><Shield/></div><div className="title"><h1>INTELLIGENT TOURIST TRACKER</h1><p>Dashboard</p></div><span className="live">● LIVE {time}</span><span className="live">{backend}</span><span className="bell"><Bell size={18}/> 4 alerts</span></header>
  {sos&&<div className="sos">🚨 SOS ALERT SENT — Location shared with emergency contacts <button onClick={()=>setSos(false)}>Close</button></div>}
  <section className="grid">
   <article className="card profile">
    <div className="top"><div className="score">92<small>AI RISK SCORE</small></div>
     <div><div className="name"><span className="avatar"><User/></span><div><h2>Priya Sharma</h2><p>Tourist ID TT-2026-041 · Chennai day trip</p></div></div>
     <strong className="safe">Safe — nalla irukkinga</strong>
     <p className="place"><MapPin size={17}/> Marina Beach - Current Location · {dist} km tracked</p>
     <div className="chips"><span>✓ Safe Zone</span><span><BatteryMedium size={16}/> Battery 78%</span><span><Wifi size={16}/> 4G Strong</span></div>
     </div></div>
    <div className="buttons"><button className="blue" onClick={()=>{if(!run)sbInsert('locations',{tourist_name:'Priya Sharma',latitude:lat,longitude:lng});setRun(!run)}}><Play size={18}/>{run?'Pause movement':'Simulate movement'}</button><button className="red" onClick={sendSOS}><Siren size={18}/>SOS</button><button className="white" onClick={reset}><RotateCcw size={18}/>Reset demo</button></div>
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
    <div className="chips"><span onClick={()=>setMsg('Enakku udhavi venum')}>I need help</span><span onClick={()=>setMsg('Hospital enga irukku?')}>Where is hospital?</span><span onClick={()=>setMsg('Evlo selavu aagum?')}>How much?</span></div>
   </article>
   <article className="card"><h3>👥 Tour Guides</h3>
    {dbGuides.length?dbGuides.map(g=><p key={g.id}><b>{g.name}</b> · {g.place} · ★ {g.rating} <button className="blue" onClick={()=>setAlertMsg(g.name+' booked!')}>Book</button></p>):<p>Guides database-la irundhu load aagudhu...</p>}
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
     <button className="red" onClick={sendSOS}>🆘 SOS Triggered</button>
    </div>
   </article>
  </section>
  <section className="card"><h3>✨ New Features Added</h3>
   <div className="grid">
    <article className="card"><h3>1 · 📡 Real-Time GPS Tracking</h3><p>Start Live Tracking press panna phone GPS-la irundhu live lat/long, accuracy, speed varum. GPS illana Marina Beach simulation mode.</p></article>
    <article className="card"><h3>2 · 🔋 Last Known Location on Phone Switch Off</h3><p>Phone off aana GPS varadhu — last known location auto-save aagi admin-ku theriyum, phone on aana sync aagum.</p></article>
    <article className="card"><h3>3 · 🖥 Live Admin Dashboard</h3><p>Live / offline / phone-off tourists, last seen, battery, alerts — ellame ore screen-la live-a update aagum.</p><button className="blue" onClick={()=>setTab('Admin')}>Open admin</button></article>
    <article className="card"><h3>4 · 🎙 Voice Translator</h3><p>Pesunga illa type pannunga — Tamil, Hindi, Telugu, Malayalam, Kannada, English translation + voice playback.</p><button className="blue" onClick={()=>setMsg('Vanakkam! Enakku udhavi venum.')}>Try translator</button></article>
    <article className="card"><h3>5 · 🧭 Guide Management (Name, Address, Phone)</h3><p>Tour guide directory — search, call, book, pudhu guide add pannalam.</p><button className="blue" onClick={()=>setTab('Guides')}>Open guides</button></article>
    <article className="card"><h3>6 · AI Risk Prediction</h3><p>Time, crowd, weather, area vachu risk score munnaadiye sollum.</p><button className="blue" onClick={()=>setAlertMsg('🤖 AI Prediction: Ippo risk low. Score 92. Evening crowd adhigam aagum.')}>Predict risk</button></article>
    <article className="card"><h3>7 · Crowd Density Alert</h3><p>Spot-la crowd adhigam aana udane advisory varum.</p><button className="blue" onClick={()=>setAlertMsg('👥 Crowd: Marina Beach ippo normal. 6 PM-ku adhigam aagum.')}>Check crowd</button></article>
    <article className="card"><h3>8 · Weather + Disaster Alert</h3><p>Mazhai / cyclone warning vandha safe point suggest pannum.</p><button className="blue" onClick={()=>setAlertMsg('🌦 Weather: Innaiku mazhai illa. Safe point: Marina Beach police booth.')}>Check weather</button></article>
    <article className="card"><h3>9 · Safe Route Suggestion</h3><p>Fastest route vida safest route-a compare panni kaattum.</p><button className="blue" onClick={()=>setAlertMsg('🧭 Safest route: Beach Road vazhiya ponga. 12 mins, safe score 94.')}>Show safe route</button></article>
    <article className="card"><h3>10 · Anomaly Detection</h3><p>Romba neram ore edathula stop / route deviation kandupidikkum.</p><button className="blue" onClick={()=>setAlertMsg('🔴 Anomaly check: Ippo ellame normal. Stop time 3 mins.')}>Check anomaly</button></article>
    <article className="card"><h3>11 · AI Chat Assistant</h3><p>Tourist kelvi-ku preset smart answers, Tanglish friendly.</p><button className="blue" onClick={()=>setAlertMsg('🤖 AI: Marina Beach safe. Crowd normal. Kapaleeshwarar 11:30-ku kelambunga.')}>Ask AI</button></article>
    <article className="card"><h3>12 · Fake Call + 3-sec SOS Hold</h3><p>Accidental press avoid panna hold, escape-ku fake call.</p><div className="buttons"><button className="white" onClick={()=>setAlertMsg('📞 Fake call varudhu... Amma calling')}>Fake call</button><button className="red" onClick={()=>setAlertMsg('🆘 SOS button-a 3 seconds hold pannunga')}>Hold SOS</button></div></article>
    <article className="card"><h3>13 · Missed Check-in Escalation</h3><p>Check-in miss aana admin-ku auto alert pogum.</p><button className="blue" onClick={()=>setAlertMsg('⏰ Check-in miss aana admin + guide-ku auto alert pogum.')}>Test escalation</button></article>
   </div>
   <button className="blue" onClick={()=>setAiOpen(!aiOpen)}>{aiOpen?'Close AI features ✕':'Try AI features →'}</button>
   {aiOpen&&<div className="card"><h3>🤖 AI Features</h3><p>AI Risk Score <b>92</b> · Safe zone · Crowd normal</p>
    <div className="buttons">
     <button className="blue" onClick={()=>setAiMsg('🤖 AI: Marina Beach safe. Kapaleeshwarar 11:30-ku kelambunga.')}>Ask AI</button>
     <button className="white" onClick={()=>setAiMsg('🧭 Safest route: Beach Road, 12 mins, score 94.')}>Safe route</button>
     <button className="white" onClick={()=>setAiMsg('🔴 Anomaly: Ellame normal. Stop time 3 mins.')}>Anomaly check</button>
     <button className="white" onClick={()=>setAiMsg('👥 Crowd normal. 6 PM-ku adhigam aagum.')}>Crowd check</button>
    </div>
    {aiMsg&&<p><b>{aiMsg}</b></p>}
   </div>}
  </section>
  {tab!=='Home'&&<section className="card"><h3>{tab}</h3>
   {tab==='Map'&&<p>Priya Sharma · Marina Beach · {lat.toFixed(6)}, {lng.toFixed(6)}</p>}
   {tab==='Voice'&&<p>Mela Voice Translator use pannunga 🎙</p>}
   {tab==='Guides'&&<p>Mela Tour Guides-la guide book pannunga 👥</p>}
   {tab==='AI'&&<p>🤖 AI Risk Score 92 · Safe zone · Next: Kapaleeshwarar 11:30 AM</p>}
   {tab==='Trip'&&<p>✓ Marina Beach 9 AM · ◉ Kapaleeshwarar 11:30 AM · ○ San Thome 2 PM · ○ Museum 4 PM</p>}
   {tab==='Admin'&&<p>🛡 Open alerts 4 · Geofences 4 zones · Tourist Safe · Last ping {time}</p>}
  </section>}
  <nav><span className={tab==='Home'?'active':''} onClick={()=>setTab('Home')}><LayoutGrid/>Home</span><span className={tab==='Map'?'active':''} onClick={()=>setTab('Map')}><Map/>Map</span><span onClick={sendSOS}><Siren/>SOS</span><span className={tab==='Voice'?'active':''} onClick={()=>setTab('Voice')}><Mic/>Voice</span><span className={tab==='Guides'?'active':''} onClick={()=>setTab('Guides')}><Users/>Guides</span><span className={tab==='AI'?'active':''} onClick={()=>setTab('AI')}><Bot/>AI</span><span className={tab==='Trip'?'active':''} onClick={()=>setTab('Trip')}><Calendar/>Trip</span><span className={'admin '+(tab==='Admin'?'active':'')} onClick={()=>setTab('Admin')}><ShieldAlert/>Admin<b>4</b></span></nav>
 </main>
}
