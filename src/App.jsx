
import {useEffect,useState} from 'react'
import {Shield,Bell,MapPin,BatteryMedium,Wifi,Play,Siren,RotateCcw,User,Radio,LayoutGrid,Map,Bot,Calendar,ShieldAlert,Mic,Users} from 'lucide-react'
const SB_URL='https://pbaxiguamssbpuwtcdfq.supabase.co'
const SB_KEY='sb_publishable_sIzZuPg7ZFDuULBpIOYzyw_IdSh9e6K'
const sb=(path,opts={})=>fetch(SB_URL+'/rest/v1/'+path,{...opts,headers:{apikey:SB_KEY,'Content-Type':'application/json',...(opts.headers||{})}})
const sbInsert=(table,row)=>sb(table,{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(row)})
export default function App(){
 const [lat,setLat]=useState(13.06293),[lng,setLng]=useState(80.28711),[dist,setDist]=useState(1.24),[sec,setSec]=useState(38),[run,setRun]=useState(false),[sos,setSos]=useState(false),[tab,setTab]=useState('Home'),[msg,setMsg]=useState(''),[alertMsg,setAlertMsg]=useState(''),[aiOpen,setAiOpen]=useState(false),[aiMsg,setAiMsg]=useState(''),[backend,setBackend]=useState('Connecting...'),[dbGuides,setDbGuides]=useState([]),[tourists,setTourists]=useState([]),[name,setName]=useState(''),[place,setPlace]=useState('Marina Beach'),[user,setUser]=useState(''),[password,setPassword]=useState(''),[loginId,setLoginId]=useState(''),[myId,setMyId]=useState(''),[routeOpen,setRouteOpen]=useState(false),[loggedIn,setLoggedIn]=useState(false),[mode,setMode]=useState('login'),[showPass,setShowPass]=useState(false),[demoMsg,setDemoMsg]=useState(''),[guideMsg,setGuideMsg]=useState(''),[guideText,setGuideText]=useState(''),[remember,setRemember]=useState(false)
 useEffect(()=>{const t=setInterval(()=>setSec(s=>s+1),1000);return()=>clearInterval(t)},[])
 const loadAll=()=>{sb('guides?select=*').then(r=>r.json()).then(d=>{if(Array.isArray(d)){setDbGuides(d);setBackend('● Backend Connected (Supabase)')}else setBackend('Backend error')}).catch(()=>setBackend('Backend offline'))
  sb('tourists?select=*&order=id.desc').then(r=>r.json()).then(d=>{if(Array.isArray(d))setTourists(d)}).catch(()=>{})}
 useEffect(()=>{loadAll();const t=setInterval(loadAll,10000);return()=>clearInterval(t)},[])
 useEffect(()=>{if(!run)return;const t=setInterval(()=>{setLat(v=>v+0.00008);setLng(v=>v+0.00005);setDist(v=>+(v+0.03).toFixed(2))},1000);return()=>clearInterval(t)},[run])
 useEffect(()=>{if(run)sbInsert('locations',{tourist_name:user,latitude:lat,longitude:lng}).catch(()=>{})},[dist])
 const time=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')
 const reset=()=>{setLat(13.06293);setLng(80.28711);setDist(1.24);setSec(38);setRun(false);setSos(false)}
 const sendSOS=()=>{setSos(true);sbInsert('alerts',{tourist_name:user,alert_type:'SOS',message:'SOS at '+lat.toFixed(6)+','+lng.toFixed(6)}).catch(()=>{})}
 const register=async()=>{if(!loginId.trim()){setAlertMsg('Name type pannunga');return} if(password.length<4){setAlertMsg('Password kammi-ya 4 letters');return}
  const id='TT-2026-'+Math.floor(100+Math.random()*900)
  const r=await sbInsert('tourists',{name:loginId,tourist_id:id,place:place,password:password}).catch(()=>null)
  if(r&&r.ok){setUser(loginId);setMyId(id);setLoginId(id);setAlertMsg('✅ Register aayiduchu! Login ID: '+id);setPassword('');setLoggedIn(true);loadAll()}else setAlertMsg('Register fail. Backend check pannunga.')}
 const login=async()=>{if(!loginId.trim()){setAlertMsg('Name type pannunga');return}
  const r=await sb('tourists?select=*&name=eq.'+encodeURIComponent(loginId.trim())).catch(()=>null)
  const d=r?await r.json().catch(()=>[]):[];const t=Array.isArray(d)?d[0]:null
  if(!t)setAlertMsg('❌ Indha name backend-la illa. Sign Up pannunga.')
  else if(t.password&&t.password!==password)setAlertMsg('❌ Password wrong.')
  else{setUser(t.name);setMyId(t.tourist_id);setAlertMsg('✅ Welcome '+t.name);setPassword('');setLoggedIn(true);loadAll()}}
 const inp={padding:'14px 18px',borderRadius:999,border:'1px solid #d7e1ec',fontSize:16,width:'100%',boxSizing:'border-box'}
 if(!loggedIn)return <main style={{minHeight:'100vh',background:'linear-gradient(180deg,#0ea5e9,#0369a1)',display:'flex',alignItems:'flex-start',justifyContent:'center',padding:'28px 14px'}}>
  <section style={{background:'#fff',borderRadius:24,width:'100%',maxWidth:520,overflow:'hidden',boxShadow:'0 20px 50px rgba(0,0,0,.25)'}}>
   <div style={{display:'flex',background:'#eef2f7',margin:14,borderRadius:14,overflow:'hidden'}}>
    <button onClick={()=>setMode('login')} style={{flex:1,padding:16,border:0,fontSize:18,fontWeight:700,cursor:'pointer',background:mode==='login'?'#0066e6':'transparent',color:mode==='login'?'#fff':'#123'}}>👤 Login</button>
    <button onClick={()=>setMode('register')} style={{flex:1,padding:16,border:0,fontSize:18,fontWeight:700,cursor:'pointer',background:mode==='register'?'#0066e6':'transparent',color:mode==='register'?'#fff':'#123'}}>👤+ Sign Up</button>
   </div>
   <div style={{padding:'10px 34px 34px'}}>
    <h2 style={{textAlign:'center',fontSize:34,margin:'14px 0 4px',color:'#0b1f3a'}}>{mode==='login'?'Welcome Back!':'Create Account'}</h2>
    <p style={{textAlign:'center',fontSize:19,margin:'0 0 8px'}}>{mode==='login'?'Login to your account':'Sign up to start tracking'}</p>
    <div style={{width:90,height:4,background:'#0066e6',borderRadius:9,margin:'0 auto 26px'}}/>
    {alertMsg&&<div className="sos">⚠️ {alertMsg} <button onClick={()=>setAlertMsg('')}>Close</button></div>}
    <div style={{display:'grid',gap:16}}>
     <input value={loginId} onChange={e=>setLoginId(e.target.value)} placeholder="👤  Name" style={inp}/>
     <div style={{position:'relative'}}>
      <input type={showPass?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="🔒  Password" style={inp}/>
      <span onClick={()=>setShowPass(!showPass)} style={{position:'absolute',right:18,top:14,cursor:'pointer',fontSize:20}}>👁</span>
     </div>
     {mode==='register'&&<input value={place} onChange={e=>setPlace(e.target.value)} placeholder="📍  Place" style={inp}/>}
     {mode==='login'&&<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <label style={{fontSize:16}}><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> Remember Me</label>
      <a href="#" onClick={e=>{e.preventDefault();setAlertMsg('Password marandhutingala? Register panna Login ID vachu marubadiyum Sign Up pannunga.')}} style={{color:'#0066e6',fontWeight:600}}>Forgot Password?</a>
     </div>}
     <button onClick={mode==='login'?login:register} style={{background:'#0066e6',color:'#fff',border:0,borderRadius:999,padding:17,fontSize:20,fontWeight:700,cursor:'pointer'}}>{mode==='login'?'➜  Login':'➜  Sign Up'}</button>
     <div style={{display:'flex',alignItems:'center',gap:14,color:'#667'}}><hr style={{flex:1}}/>OR<hr style={{flex:1}}/></div>
     <button onClick={()=>setAlertMsg('Google login demo: Login ID + Password use pannunga')} style={{background:'#fff',border:'1px solid #d7e1ec',borderRadius:999,padding:15,fontSize:17,cursor:'pointer'}}><b style={{color:'#ea4335'}}>G</b> &nbsp;Continue with Google</button>
     <button onClick={()=>setAlertMsg('Apple login demo: Login ID + Password use pannunga')} style={{background:'#fff',border:'1px solid #d7e1ec',borderRadius:999,padding:15,fontSize:17,cursor:'pointer'}}>🍎 &nbsp;Continue with Apple</button>
     <p style={{textAlign:'center',fontSize:17}}>{mode==='login'?"Don't have an account? ":'Already have an account? '}
      <a href="#" onClick={e=>{e.preventDefault();setMode(mode==='login'?'register':'login')}} style={{color:'#0066e6',fontWeight:700}}>{mode==='login'?'Sign Up >':'Login >'}</a></p>
     <p style={{textAlign:'center',margin:0}}>{backend}</p>
    </div>
   </div>
  </section>
 </main>
 return <main>
  <header><div className="logo"><Shield/></div><div className="title"><h1>INTELLIGENT TOURIST TRACKER</h1><p>Admin Dashboard</p></div><span className="live">● LIVE {time}</span><span className="live">{backend}</span><span className="bell"><Bell size={18}/> 4 alerts</span>
  <button className="white" onClick={()=>{setLoggedIn(false);setMode('login')}}>Logout</button></header>
  {sos&&<div className="sos">🚨 SOS ALERT SENT <button onClick={()=>setSos(false)}>Close</button></div>}
  {alertMsg&&<div className="sos">⚠️ {alertMsg} <button onClick={()=>setAlertMsg('')}>Close</button></div>}
  <section className="grid">
   <article className="card profile"><div className="top"><div className="score">92<small>AI RISK SCORE</small></div>
    <div><div className="name"><span className="avatar"><User/></span><div><h2>{user}</h2><p>Tourist ID {myId} · Chennai day trip</p></div></div>
    <strong className="safe">Safe — nalla irukkinga</strong>
    <p className="place"><MapPin size={17}/> Marina Beach · {dist} km tracked</p>
    <div className="chips"><span>✓ Safe Zone</span><span><BatteryMedium size={16}/> Battery 78%</span><span><Wifi size={16}/> 4G Strong</span></div></div></div>
    <div className="buttons"><button className="blue" onClick={()=>setRun(!run)}><Play size={18}/>{run?'Pause movement':'Simulate movement'}</button><button className="red" onClick={sendSOS}><Siren size={18}/>SOS</button><button className="white" onClick={reset}><RotateCcw size={18}/>Reset demo</button></div>
   </article>
   <article className="card dark"><h3><Radio size={19}/> Live status</h3><p>Location ping <b>every 10 sec</b></p><p>Session <b>{time}</b></p><p>Geofences <b>4 zones</b></p><p>Alerts <b>4</b></p>
   <a className="mapbtn" target="_blank" href={`https://www.bing.com/maps?q=${lat}%2C${lng}`}>Open live map</a></article>
  </section>
  <section className="card track"><div className="trackhead"><h3>⌖ Real-Time Location Tracking</h3><span className="status">● {run?'Moving':'Not started'}</span></div>
   <div className="coords"><div>LATITUDE<b>{lat.toFixed(6)}</b></div><div>LONGITUDE<b>{lng.toFixed(6)}</b></div><div>ACCURACY<b>±18 m</b></div><div>SPEED<b>{run?'4.2 km/h':'—'}</b></div></div>
   <iframe title="map" src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng-0.02}%2C${lat-0.012}%2C${lng+0.02}%2C${lat+0.012}&layer=mapnik&marker=${lat}%2C${lng}`}/></section>
  <section className="grid">
   <article className="card"><h3>🎙 Voice Translator</h3><div className="buttons"><button className="blue" onClick={()=>setMsg('Vanakkam!')}>▶ Speak</button><button className="white" onClick={()=>setMsg('')}>Clear</button></div>
    {msg&&<p><b>{msg}</b></p>}<div className="chips"><span onClick={()=>setMsg('Enakku udhavi venum')}>I need help</span><span onClick={()=>setMsg('Hospital enga irukku?')}>Hospital?</span></div></article>
   <article className="card"><h3>👥 Tour Guides</h3>
    {dbGuides.length?dbGuides.map(g=><p key={g.id}><b>{g.name}</b> · {g.place} · ★ {g.rating} <button className="blue" onClick={()=>setAlertMsg(g.name+' booked!')}>Book</button></p>):<p>Guides load aagudhu...</p>}</article>
  </section>
  <section className="grid">
   <article className="card"><h3>🧭 My Guide</h3><p><b>Arun Kumar</b> · 0.4 km</p>
    <div className="buttons"><button className="blue" onClick={()=>setGuideMsg('📞 Arun Kumar-ku call pogudhu...')}>📞 Call guide</button><button className="white" onClick={()=>setGuideMsg('💬 Message type pannunga:')}>💬 Message</button></div>
    {guideMsg&&<div><p style={{background:'#ecfdf5',border:'1px solid #a7f3d0',borderRadius:14,padding:'14px 16px',fontWeight:700}}>{guideMsg}</p>
    <div className="buttons"><input value={guideText} onChange={e=>setGuideText(e.target.value)} placeholder="Guide-ku message type pannunga" style={{padding:'13px 16px',borderRadius:999,border:'1px solid #d7e1ec',fontSize:16}}/>
    <button className="blue" onClick={()=>{if(guideText.trim()){setGuideMsg('✅ Message anuppiyachu: "'+guideText+'"');setGuideText('')}else setGuideMsg('First message type pannunga')}}>Send ➜</button></div></div>}</article>
   <article className="card"><h3>⚡ Demo simulations</h3><div className="buttons">
    <button className="white" onClick={()=>setDemoMsg('🚧 DANGER ZONE! AI Risk Score 92 → 45. Admin-ku alert poayiduchu!')}>🚧 Danger Zone</button>
    <button className="white" onClick={()=>setDemoMsg('🧭 ROUTE DEVIATION! Score 92 → 68. Safe route-ku thirumba ponga.')}>🧭 Route Deviation</button>
    <button className="white" onClick={()=>setDemoMsg('🔋 LOW BATTERY! Battery 15%. Charge pannunga.')}>🔋 Low Battery</button>
    <button className="white" onClick={()=>setDemoMsg('⏰ MISSED CHECK-IN! Admin + guide-ku alert poayiduchu!')}>⏰ Missed Check-in</button>
    <button className="red" onClick={()=>{sendSOS();setDemoMsg('🆘 SOS SENT! Location emergency contacts + admin-ku poayiduchu!')}}>🆘 SOS Triggered</button></div>
    {demoMsg&&<p style={{background:'#fff1f2',border:'1px solid #fecdd3',borderRadius:14,padding:'14px 16px',fontWeight:700}}>{demoMsg}</p>}</article>
  </section>
  <section className="card"><h3>🖥 Admin — Live Tourists (Database)</h3>
   {tourists.length?tourists.map(t=><p key={t.id}>🟢 <b>{t.name}</b> · {t.tourist_id} · {t.place} · Score {t.risk_score} · Battery {t.battery}%</p>):<p>Load aagudhu...</p>}
   <button className="blue" onClick={loadAll}>Refresh list</button></section>
  <section className="card"><h3>✨ New Features Added (1-13)</h3><div className="grid">
   {['1 📡 Real-Time GPS','2 🔋 Last Known Location','3 🖥 Live Admin','4 🎙 Voice Translator','5 🧭 Guide Management','6 AI Risk Prediction','7 Crowd Alert','8 Weather Alert','9 Safe Route','10 Anomaly Detection','11 AI Chat','12 Fake Call + SOS','13 Missed Check-in'].map(f=><article key={f} className="card"><h3>{f}</h3><button className="blue" onClick={()=>f.startsWith('9')?setRouteOpen(true):setAlertMsg('✅ '+f+' working')}>Try</button></article>)}
   </div>
   <button className="blue" onClick={()=>setAiOpen(!aiOpen)}>{aiOpen?'Close AI ✕':'Try AI features →'}</button>
   {aiOpen&&<div className="card"><h3>🤖 AI Features</h3><div className="buttons"><button className="blue" onClick={()=>setAiMsg('🤖 Marina Beach safe.')}>Ask AI</button><button className="white" onClick={()=>{setAiMsg('🧭 Safest route ready');setRouteOpen(true)}}>Safe route</button></div>{aiMsg&&<p><b>{aiMsg}</b></p>}</div>}
   {routeOpen&&<div className="card"><h3>🧭 Safe Route: Marina Beach → Kapaleeshwarar Temple</h3>
   <p>🟢 <b>Start:</b> Marina Beach</p><p>⬇️ <b>Step 1:</b> Beach Road vazhiya south · 1.2 km</p>
   <p>➡️ <b>Step 2:</b> San Thome High Road right · 800 m</p><p>⬇️ <b>Step 3:</b> Mada Street straight · 500 m</p>
   <p>🏁 <b>Reach:</b> Kapaleeshwarar · 2.5 km · 12 mins · Safe score 94</p>
   <iframe title="Safe route map" style={{width:'100%',height:320,border:0,borderRadius:16}} src="https://maps.google.com/maps?saddr=Marina+Beach+Chennai&daddr=Kapaleeshwarar+Temple+Chennai&output=embed"/>
   <p><a className="mapbtn" target="_blank" href="https://www.google.com/maps/dir/Marina+Beach+Chennai/Kapaleeshwarar+Temple+Chennai">🗺 Route map open pannunga</a></p></div>}
  </section>
  {tab!=='Home'&&<section className="card"><h3>{tab}</h3><p>{user} · {myId} · {lat.toFixed(6)}, {lng.toFixed(6)}</p></section>}
  <nav><span className={tab==='Home'?'active':''} onClick={()=>setTab('Home')}><LayoutGrid/>Home</span><span className={tab==='Map'?'active':''} onClick={()=>setTab('Map')}><Map/>Map</span><span onClick={sendSOS}><Siren/>SOS</span><span className={tab==='Voice'?'active':''} onClick={()=>setTab('Voice')}><Mic/>Voice</span><span className={tab==='Guides'?'active':''} onClick={()=>setTab('Guides')}><Users/>Guides</span><span className={tab==='AI'?'active':''} onClick={()=>setTab('AI')}><Bot/>AI</span><span className={tab==='Trip'?'active':''} onClick={()=>setTab('Trip')}><Calendar/>Trip</span><span className={'admin '+(tab==='Admin'?'active':'')} onClick={()=>setTab('Admin')}><ShieldAlert/>Admin<b>4</b></span></nav>
 </main>
}
