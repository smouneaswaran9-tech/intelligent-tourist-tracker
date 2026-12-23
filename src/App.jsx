
import {useEffect,useState} from 'react'
import {Shield,Bell,MapPin,BatteryMedium,Wifi,Play,Siren,RotateCcw,User,Radio,LayoutGrid,Map,Bot,Calendar,ShieldAlert,Mic,Users} from 'lucide-react'
const SB_URL='https://pbaxiguamssbpuwtcdfq.supabase.co'
const SB_KEY='sb_publishable_sIzZuPg7ZFDuULBpIOYzyw_IdSh9e6K'
const sb=(path,opts={})=>fetch(SB_URL+'/rest/v1/'+path,{...opts,headers:{apikey:SB_KEY,'Content-Type':'application/json',...(opts.headers||{})}})
const sbInsert=(table,row)=>sb(table,{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(row)})
export default function App(){
 const [lat,setLat]=useState(13.06293),[lng,setLng]=useState(80.28711),[dist,setDist]=useState(1.24),[sec,setSec]=useState(38),[run,setRun]=useState(false),[sos,setSos]=useState(false),[tab,setTab]=useState('Home'),[msg,setMsg]=useState(''),[alertMsg,setAlertMsg]=useState(''),[aiOpen,setAiOpen]=useState(false),[aiMsg,setAiMsg]=useState(''),[backend,setBackend]=useState('Connecting...'),[dbGuides,setDbGuides]=useState([]),[tourists,setTourists]=useState([]),[name,setName]=useState(''),[place,setPlace]=useState('Marina Beach'),[user,setUser]=useState('Priya Sharma'),[password,setPassword]=useState('')
 useEffect(()=>{const t=setInterval(()=>setSec(s=>s+1),1000);return()=>clearInterval(t)},[])
 const loadAll=()=>{sb('guides?select=*').then(r=>r.json()).then(d=>{if(Array.isArray(d)){setDbGuides(d);setBackend('● Backend Connected (Supabase)')}else setBackend('Backend error')}).catch(()=>setBackend('Backend offline'))
  sb('tourists?select=*&order=id.desc').then(r=>r.json()).then(d=>{if(Array.isArray(d))setTourists(d)}).catch(()=>{})}
 useEffect(()=>{loadAll();const t=setInterval(loadAll,10000);return()=>clearInterval(t)},[])
 useEffect(()=>{if(!run)return;const t=setInterval(()=>{setLat(v=>v+0.00008);setLng(v=>v+0.00005);setDist(v=>+(v+0.03).toFixed(2))},1000);return()=>clearInterval(t)},[run])
 useEffect(()=>{if(run)sbInsert('locations',{tourist_name:user,latitude:lat,longitude:lng}).catch(()=>{})},[dist])
 const time=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')
 const reset=()=>{setLat(13.06293);setLng(80.28711);setDist(1.24);setSec(38);setRun(false);setSos(false)}
 const sendSOS=()=>{setSos(true);sbInsert('alerts',{tourist_name:user,alert_type:'SOS',message:'SOS at '+lat.toFixed(6)+','+lng.toFixed(6)}).catch(()=>{})}
 const register=async()=>{if(!name.trim()){setAlertMsg('Name type pannunga');return} if(password.length<4){setAlertMsg('Password kammi-ya 4 letters type pannunga');return}
  const id='TT-2026-'+Math.floor(100+Math.random()*900)
  const r=await sbInsert('tourists',{name:name,tourist_id:id,place:place,password:password}).catch(()=>null)
  if(r&&r.ok){setUser(name);setAlertMsg('✅ Register aayiduchu! Welcome '+name+' · ID '+id);setName('');setPassword('');loadAll()}else setAlertMsg('Register fail. Supabase permission check pannunga.')}
 const login=()=>{const t=tourists.find(x=>x.name.toLowerCase()===name.trim().toLowerCase())
  if(!t)setAlertMsg('Indha name illa. First Register pannunga.')
  else if(t.password&&t.password!==password)setAlertMsg('❌ Password wrong. Marubadiyum type pannunga.')
  else{setUser(t.name);setAlertMsg('✅ Login aayiduchu! Welcome '+t.name);setPassword('')}}
 return <main>
  <header><div className="logo"><Shield/></div><div className="title"><h1>INTELLIGENT TOURIST TRACKER</h1><p>Dashboard</p></div><span className="live">● LIVE {time}</span><span className="live">{backend}</span><span className="bell"><Bell size={18}/> 4 alerts</span></header>
  {sos&&<div className="sos">🚨 SOS ALERT SENT — Location shared with emergency contacts <button onClick={()=>setSos(false)}>Close</button></div>}
  {alertMsg&&<div className="sos">⚠️ {alertMsg} <button onClick={()=>setAlertMsg('')}>Close</button></div>}
  <section className="card"><h3>👤 Tourist Login / Register</h3>
   <div className="buttons">
    <input value={name} onChange={e=>setName(e.target.value)} placeholder="Unga name type pannunga" style={{padding:'13px 16px',borderRadius:999,border:'1px solid #d7e1ec',fontSize:16}}/>
    <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" style={{padding:'13px 16px',borderRadius:999,border:'1px solid #d7e1ec',fontSize:16}}/>
    <input value={place} onChange={e=>setPlace(e.target.value)} placeholder="Place" style={{padding:'13px 16px',borderRadius:999,border:'1px solid #d7e1ec',fontSize:16}}/>
    <button className="blue" onClick={register}>Register</button>
    <button className="white" onClick={login}>Login</button>
   </div><p>Logged in: <b>{user}</b></p>
  </section>
  <section className="grid">
   <article className="card profile">
    <div className="top"><div className="score">92<small>AI RISK SCORE</small></div>
     <div><div className="name"><span className="avatar"><User/></span><div><h2>{user}</h2><p>Tourist ID TT-2026-041 · Chennai day trip</p></div></div>
     <strong className="safe">Safe — nalla irukkinga</strong>
     <p className="place"><MapPin size={17}/> Marina Beach - Current Location · {dist} km tracked</p>
     <div className="chips"><span>✓ Safe Zone</span><span><BatteryMedium size={16}/> Battery 78%</span><span><Wifi size={16}/> 4G Strong</span></div>
     </div></div>
    <div className="buttons"><button className="blue" onClick={()=>setRun(!run)}><Play size={18}/>{run?'Pause movement':'Simulate movement'}</button><button className="red" onClick={sendSOS}><Siren size={18}/>SOS</button><button className="white" onClick={reset}><RotateCcw size={18}/>Reset demo</button></div>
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
  <section className="card"><h3>🖥 Admin — Live Tourists (Database)</h3>
   {tourists.length?tourists.map(t=><p key={t.id}>🟢 <b>{t.name}</b> · {t.tourist_id} · {t.place} · Score {t.risk_score} · Battery {t.battery}% · {t.status}</p>):<p>Tourists load aagudhu... Register panna inga varum.</p>}
   <button className="blue" onClick={loadAll}>Refresh list</button>
  </section>
  <section className="card"><h3>✨ New Features Added</h3>
   <div className="grid">
    <article className="card"><h3>1 · 📡 Real-Time GPS Tracking</h3><p>Live lat/long, accuracy, speed. GPS illana Marina Beach simulation.</p></article>
    <article className="card"><h3>2 · 🔋 Last Known Location</h3><p>Phone off aana last location database-la save aagum.</p></article>
    <article className="card"><h3>3 · 🖥 Live Admin Dashboard</h3><p>Mela Admin list-la ella tourist-um live.</p></article>
    <article className="card"><h3>4 · 🎙 Voice Translator</h3><p>Tamil, Hindi, Telugu, Malayalam, Kannada, English.</p></article>
    <article className="card"><h3>5 · 🧭 Guide Management</h3><p>Guide search, call, book.</p></article>
    <article className="card"><h3>6 · AI Risk Prediction</h3><p>Risk score munnaadiye sollum.</p><button className="blue" onClick={()=>setAlertMsg('🤖 AI: Risk low. Score 92.')}>Predict risk</button></article>
    <article className="card"><h3>7 · Crowd Density Alert</h3><p>Crowd adhigam aana advisory.</p><button className="blue" onClick={()=>setAlertMsg('👥 Crowd normal. 6 PM adhigam.')}>Check crowd</button></article>
    <article className="card"><h3>8 · Weather + Disaster Alert</h3><p>Mazhai warning, safe point.</p><button className="blue" onClick={()=>setAlertMsg('🌦 Mazhai illa. Safe point: police booth.')}>Check weather</button></article>
    <article className="card"><h3>9 · Safe Route Suggestion</h3><p>Safest route compare.</p><button className="blue" onClick={()=>setAlertMsg('🧭 Beach Road, 12 mins, score 94.')}>Show safe route</button></article>
    <article className="card"><h3>10 · Anomaly Detection</h3><p>Stop / route deviation kandupidikkum.</p><button className="blue" onClick={()=>setAlertMsg('🔴 Ellame normal.')}>Check anomaly</button></article>
    <article className="card"><h3>11 · AI Chat Assistant</h3><p>Tanglish smart answers.</p><button className="blue" onClick={()=>setAlertMsg('🤖 Marina Beach safe.')}>Ask AI</button></article>
    <article className="card"><h3>12 · Fake Call + SOS Hold</h3><p>Escape-ku fake call.</p><button className="white" onClick={()=>setAlertMsg('📞 Fake call... Amma calling')}>Fake call</button></article>
    <article className="card"><h3>13 · Missed Check-in Escalation</h3><p>Admin-ku auto alert.</p><button className="blue" onClick={()=>setAlertMsg('⏰ Admin + guide-ku alert pogum.')}>Test escalation</button></article>
   </div>
   <button className="blue" onClick={()=>setAiOpen(!aiOpen)}>{aiOpen?'Close AI features ✕':'Try AI features →'}</button>
   {aiOpen&&<div className="card"><h3>🤖 AI Features</h3><p>AI Risk Score <b>92</b> · Safe zone</p>
    <div className="buttons"><button className="blue" onClick={()=>setAiMsg('🤖 Marina Beach safe.')}>Ask AI</button><button className="white" onClick={()=>setAiMsg('🧭 Beach Road safe route.')}>Safe route</button><button className="white" onClick={()=>setAiMsg('🔴 Anomaly normal.')}>Anomaly check</button></div>
    {aiMsg&&<p><b>{aiMsg}</b></p>}</div>}
  </section>
  {tab!=='Home'&&<section className="card"><h3>{tab}</h3>
   {tab==='Map'&&<p>{user} · Marina Beach · {lat.toFixed(6)}, {lng.toFixed(6)}</p>}
   {tab==='Voice'&&<p>Mela Voice Translator use pannunga 🎙</p>}
   {tab==='Guides'&&<p>Mela Tour Guides-la book pannunga 👥</p>}
   {tab==='AI'&&<p>🤖 AI Risk Score 92 · Safe zone</p>}
   {tab==='Trip'&&<p>✓ Marina Beach 9 AM · ◉ Kapaleeshwarar 11:30 AM · ○ San Thome 2 PM</p>}
   {tab==='Admin'&&<p>🛡 Mela Admin list paarunga. Tourists: {tourists.length}</p>}
  </section>}
  <nav><span className={tab==='Home'?'active':''} onClick={()=>setTab('Home')}><LayoutGrid/>Home</span><span className={tab==='Map'?'active':''} onClick={()=>setTab('Map')}><Map/>Map</span><span onClick={sendSOS}><Siren/>SOS</span><span className={tab==='Voice'?'active':''} onClick={()=>setTab('Voice')}><Mic/>Voice</span><span className={tab==='Guides'?'active':''} onClick={()=>setTab('Guides')}><Users/>Guides</span><span className={tab==='AI'?'active':''} onClick={()=>setTab('AI')}><Bot/>AI</span><span className={tab==='Trip'?'active':''} onClick={()=>setTab('Trip')}><Calendar/>Trip</span><span className={'admin '+(tab==='Admin'?'active':'')} onClick={()=>setTab('Admin')}><ShieldAlert/>Admin<b>4</b></span></nav>
 </main>
}
