const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const {validateEvent,ics,pinOk,token,hash,paymentOptions,deposit}=require('./lib/core');
const auth=require('./lib/admin-auth');
const thumbnail=require('./lib/thumbnail');
const root=__dirname,dbFile=path.join(root,'data.json');
let db={events:[],bookings:[],users:[],admin:null,sessions:[],trackEvents:[]};try{db={...db,...JSON.parse(fs.readFileSync(dbFile))}}catch{}
let mongo=null;
async function initMongo(){if(!process.env.MONGODB_URI)return;try{const {MongoClient}=require('mongodb');const c=new MongoClient(process.env.MONGODB_URI);await c.connect();mongo=c.db(process.env.MONGODB_DB||'hurk_shinobe');for(const k of ['events','bookings','users','sessions']){const rows=await mongo.collection(k).find({}).toArray();if(rows.length)db[k]=rows}try{db.trackEvents=await mongo.collection('trackEvents').find({}).sort({ts:-1}).limit(5000).toArray()}catch(e){}const adm=await mongo.collection('admin').findOne({_id:'admin'});if(adm){delete adm._id;db.admin=adm}console.log('mongo connected')}catch(e){console.error('mongo unavailable, file store',e.message)}}
async function save(){if(mongo){for(const k of ['events','bookings','users','sessions']){await mongo.collection(k).deleteMany({});if(db[k].length)await mongo.collection(k).insertMany(db[k])}await mongo.collection('admin').deleteMany({});if(db.admin)await mongo.collection('admin').insertOne({_id:'admin',...db.admin})}else fs.writeFileSync(dbFile,JSON.stringify(db,null,2))}
const send=(res,code,obj,type='application/json')=>{res.writeHead(code,{'Content-Type':type});res.end(type==='application/json'?JSON.stringify(obj):obj)};
const body=req=>new Promise(r=>{let s='';req.on('data',c=>s+=c);req.on('end',()=>{try{r(JSON.parse(s||'{}'))}catch{r({})}})});
const cookie=(req,name)=>{const m=(req.headers.cookie||'').match(new RegExp(name+'=([^;]+)'));return m?decodeURIComponent(m[1]):''};
const sessionRaw=req=>(req.headers.authorization||'').replace(/^Bearer /,'')||cookie(req,'hurk_admin');
// Temporary PIN works ONLY before first setup; after password locked, session only.
const admin=req=>auth.sessionOk(db.sessions,sessionRaw(req))||(auth.setupRequired(db.admin)&&pinOk(req.headers['x-admin-pin'],process.env.ADMIN_PIN||process.env.SYNC_ADMIN_PIN));
// --- Proprietary analytics (Legendary Legacy pattern, 25 Dec 2026) ---
const DEFAULT_REF='DOLO45';const TRACK_TYPES=['visit','click','signup','booking','order'];
const cleanTrackRef=v=>{const r=String(v||'').trim().toUpperCase().replace(/[^A-Z0-9_-]/g,'').slice(0,24);return r||DEFAULT_REF};
async function recordTrack(type,ref,item,visitor){const e={type:TRACK_TYPES.includes(type)?type:'visit',ref:cleanTrackRef(ref),item:String(item||'').slice(0,120),visitorId:visitor?crypto.createHash('sha256').update(String(visitor)).digest('hex').slice(0,24):'',ts:new Date().toISOString()};db.trackEvents.push(e);if(db.trackEvents.length>5000)db.trackEvents.splice(0,db.trackEvents.length-5000);if(mongo){try{await mongo.collection('trackEvents').insertOne({...e})}catch(err){}}return e}
function referralSummary(req){const rows={};const row=r=>rows[r]||(rows[r]={ref:r,visits:0,visitors:new Set(),clicks:0,signups:0,bookings:0});
 let visits=0,clicks=0;const visitors=new Set();const clickItems={};
 for(const e of db.trackEvents){const r=row(cleanTrackRef(e.ref));if(e.type==='visit'){visits++;r.visits++;if(e.visitorId){visitors.add(e.ref+':'+e.visitorId);r.visitors.add(e.visitorId)}}else if(e.type==='click'){clicks++;r.clicks++;if(e.item)clickItems[e.item]=(clickItems[e.item]||0)+1}else if(e.type==='signup')r.signups++;else if(e.type==='booking')r.bookings++}
 for(const u of db.users)row(cleanTrackRef(u.ref)).signups++;
 for(const b of db.bookings)row(cleanTrackRef(b.ref)).bookings++;
 const proto=(req.headers['x-forwarded-proto']||'https').split(',')[0];
 return {ok:true,app:'the-hurk-shinobe',storage:mongo?'mongo':'file/memory',trackedLink:proto+'://'+req.headers.host+'/?ref='+DEFAULT_REF,totals:{visits,uniqueVisitors:visitors.size,clicks,signups:db.users.length,bookings:db.bookings.length},byRef:Object.values(rows).map(r=>({ref:r.ref,visits:r.visits,visitors:r.visitors.size,clicks:r.clicks,signups:r.signups,bookings:r.bookings})).sort((a,z)=>z.bookings-a.bookings||z.signups-a.signups||z.visits-a.visits),byClickItem:Object.entries(clickItems).map(([item,count])=>({item,count})).sort((a,z)=>z.count-a.count),generatedAt:new Date().toISOString()}}
async function startSession(res){const s=auth.createSession(db.sessions);db.sessions=s.sessions;await save();res.setHeader('Set-Cookie',`hurk_admin=${s.raw}; HttpOnly; Path=/; Max-Age=${7*86400}; SameSite=Lax${process.env.PUBLIC_URL&&process.env.PUBLIC_URL.startsWith('https')?'; Secure':''}`);return s.raw}
async function mail(to,subject,text){ // SMTP hooks: set SMTP_HOST/PORT/USER/PASS/FROM + install nodemailer, or EMAIL_WEBHOOK_URL
 if(process.env.EMAIL_WEBHOOK_URL){await fetch(process.env.EMAIL_WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${process.env.EMAIL_WEBHOOK_TOKEN||''}`},body:JSON.stringify({to,subject,text})});return true}
 if(process.env.SMTP_HOST){try{const nm=require('nodemailer');const t=nm.createTransport({host:process.env.SMTP_HOST,port:+process.env.SMTP_PORT||587,auth:process.env.SMTP_USER?{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}:undefined});await t.sendMail({from:process.env.SMTP_FROM||process.env.SMTP_USER,to,subject,text});return true}catch(e){console.error(e.message)}}
 console.log('email not configured for',to,subject);return false}
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer(async(req,res)=>{const u=new URL(req.url,'http://x'),p=u.pathname;
 try{
 const thumb=thumbnail.buffer(p);if(thumb){res.writeHead(200,{'Content-Type':'image/jpeg','Content-Length':thumb.length,'Cache-Control':'public, max-age=604800, immutable'});return res.end(thumb)}
 if(p==='/health')return send(res,200,{ok:true,db:mongo?'mongo':'file',events:db.events.length});
 if(p==='/api/track'&&req.method==='POST'){const b=await body(req);const e=await recordTrack(b.type,b.ref,b.item,b.visitor);return send(res,200,{ok:true,ref:e.ref,type:e.type})}
 if(p==='/api/admin/analytics'&&req.method==='GET'){if(!admin(req))return send(res,401,{error:'admin login required'});return send(res,200,referralSummary(req))}
 if(p==='/api/admin/status')return send(res,200,{setupRequired:auth.setupRequired(db.admin),locked:!!(db.admin&&db.admin.locked),signedIn:auth.sessionOk(db.sessions,sessionRaw(req))});
 if(p==='/api/admin/setup'&&req.method==='POST'){const b=await body(req);const r=auth.setupAdminPassword(db.admin,b,process.env.ADMIN_PIN||process.env.SYNC_ADMIN_PIN);if(r.error)return send(res,r.code,{error:r.error});db.admin=r.admin;const raw=await startSession(res);return send(res,201,{ok:true,locked:true,note:'Password saved and locked. Use it to log in from now on.',token:raw})}
 if(p==='/api/admin/login'&&req.method==='POST'){if(auth.setupRequired(db.admin))return send(res,409,{error:'setup_required',setupRequired:true,note:'First login: create your own password with the temporary PIN.'});const b=await body(req);if(!auth.verifyPassword(b.password,db.admin))return send(res,401,{error:'wrong password'});const raw=await startSession(res);return send(res,200,{ok:true,token:raw})}
 if(p==='/api/admin/logout'&&req.method==='POST'){db.sessions=auth.revokeSession(db.sessions,sessionRaw(req));await save();res.setHeader('Set-Cookie','hurk_admin=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax');return send(res,200,{ok:true})}
 if(p==='/api/config')return send(res,200,{paymentOptions:paymentOptions(),bookingEmail:process.env.BOOKING_EMAIL||'',calendarIcs:'/api/calendar.ics'});
 if(p==='/api/calendar.ics')return send(res,200,ics(db.events),'text/calendar');
 if(p==='/api/events'&&req.method==='GET')return send(res,200,db.events.sort((a,b)=>new Date(a.date)-new Date(b.date)));
 if(p.startsWith('/api/events')&&req.method!=='GET'){if(!admin(req))return send(res,401,{error:'admin login required'});const b=await body(req);
   if(req.method==='POST'){const e=validateEvent(b);if(e.length)return send(res,400,{errors:e});const ev={id:crypto.randomUUID(),...b};db.events.push(ev);await save();return send(res,201,ev)}
   const id=p.split('/')[3],i=db.events.findIndex(x=>x.id===id);if(i<0)return send(res,404,{error:'not found'});
   if(req.method==='PUT'){db.events[i]={...db.events[i],...b,id};await save();return send(res,200,db.events[i])}
   if(req.method==='DELETE'){db.events.splice(i,1);await save();return send(res,200,{deleted:id})}}
 if(p==='/api/bookings'&&req.method==='POST'){const b=await body(req);if(!b.name||!b.email||!b.date)return send(res,400,{error:'name, email, date required'});
   const bk={id:crypto.randomUUID(),...b,ref:cleanTrackRef(b.ref),depositDue:deposit(b.amount,b.depositPct||50),status:'pending_payment',createdAt:new Date().toISOString()};db.bookings.push(bk);await save();
   await mail(process.env.BOOKING_EMAIL||b.email,'New Hurk Shinobe booking pre-reserve',JSON.stringify(bk,null,2));
   return send(res,201,{...bk,paymentOptions:paymentOptions(),note:'Pre-reserve held pending deposit. Pay via a listed option; no card data collected here.'})}
 if(p==='/api/bookings'&&req.method==='GET'){if(!admin(req))return send(res,401,{error:'admin login required'});return send(res,200,db.bookings)}
 if(p==='/api/payment/webhook'&&req.method==='POST'){const raw=await new Promise(r=>{let s='';req.on('data',c=>s+=c);req.on('end',()=>r(s))});
   if(process.env.PAYMENT_WEBHOOK_SECRET){const sig=crypto.createHmac('sha256',process.env.PAYMENT_WEBHOOK_SECRET).update(raw).digest('hex');if(!pinOk(req.headers['x-signature'],sig))return send(res,401,{error:'bad signature'})}
   const b=JSON.parse(raw||'{}'),bk=db.bookings.find(x=>x.id===b.bookingId);if(bk){bk.status=b.status||'deposit_paid';await save()}return send(res,200,{ok:true})}
 if(p==='/api/auth/signup'&&req.method==='POST'){const b=await body(req);if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email||''))return send(res,400,{error:'valid email required'});
   const t=token(),user={id:crypto.randomUUID(),email:b.email.toLowerCase(),name:b.name||'',ref:cleanTrackRef(b.ref),verified:false,verifyHash:hash(t),expires:Date.now()+86400e3};db.users=db.users.filter(x=>x.email!==user.email);db.users.push(user);await save();
   const link=`${process.env.PUBLIC_URL||''}/api/auth/verify?token=${t}`;const sent=await mail(user.email,'Verify your Hurk Shinobe account',`Tap to verify: ${link}`);
   return send(res,201,{ok:true,emailSent:sent,note:sent?'Check email to verify.':'Email provider not configured yet (SMTP_* / EMAIL_WEBHOOK_URL).'})}
 if(p==='/api/auth/verify'){const user=db.users.find(x=>x.verifyHash===hash(u.searchParams.get('token')||'')&&x.expires>Date.now());if(!user)return send(res,400,'Invalid or expired link','text/html');user.verified=true;delete user.verifyHash;await save();return send(res,200,'<h1>Email verified — welcome to The Hurk Shinobe.</h1>','text/html')}
 // static
 let file=p==='/'?'index.html':p.slice(1);if(!path.extname(file))file+='.html';
 const fp=path.join(root,file);if(!fp.startsWith(root)||!fs.existsSync(fp))return send(res,404,{error:'not found'});
 const type=mime[path.extname(fp)]||'application/octet-stream',size=fs.statSync(fp).size,range=req.headers.range;
 if(range){const m=/bytes=(\d*)-(\d*)/.exec(range);let start=m&&m[1]?+m[1]:0,end=m&&m[2]?Math.min(+m[2],size-1):size-1;
  if(!m||start>end||start>=size){res.writeHead(416,{'Content-Range':`bytes */${size}`});return res.end()}
  res.writeHead(206,{'Content-Type':type,'Content-Length':end-start+1,'Content-Range':`bytes ${start}-${end}/${size}`,'Accept-Ranges':'bytes'});
  return fs.createReadStream(fp,{start,end}).pipe(res)}
 res.writeHead(200,{'Content-Type':type,'Content-Length':size,'Accept-Ranges':'bytes'});fs.createReadStream(fp).pipe(res);
 }catch(e){console.error(e);send(res,500,{error:'server error'})}});
initMongo().finally(()=>server.listen(process.env.PORT||3000,()=>console.log('hurk listening',process.env.PORT||3000)));
