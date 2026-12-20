const crypto=require('crypto');
const esc=s=>String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
function validateEvent(e={}){const errs=[];if(!e.title)errs.push('title required');if(!e.date||isNaN(Date.parse(e.date)))errs.push('valid date required');return errs}
function googleCalendarUrl(e){const d=new Date(e.date),end=new Date(d.getTime()+2*3600e3),f=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const p=new URLSearchParams({action:'TEMPLATE',text:e.title,dates:`${f(d)}/${f(end)}`,details:e.description||'',location:e.venue||e.location||''});return 'https://calendar.google.com/calendar/render?'+p}
function ics(events){const f=x=>new Date(x).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//The Hurk Shinobe//Events//EN',...events.flatMap(e=>['BEGIN:VEVENT',`UID:${e.id}@hurk-shinobe`,`DTSTAMP:${f(Date.now())}`,`DTSTART:${f(e.date)}`,`SUMMARY:${esc(e.title)}`,`LOCATION:${esc(e.venue||e.location||'')}`,`DESCRIPTION:${esc(e.description||'')}`,'END:VEVENT']),'END:VCALENDAR'].join('\r\n')}
function deposit(amount,pct=50){return Math.round(Number(amount||0)*pct)/100}
function pinOk(given,expected){if(!expected||!given)return false;const a=Buffer.from(String(given)),b=Buffer.from(String(expected));return a.length===b.length&&crypto.timingSafeEqual(a,b)}
function token(){return crypto.randomBytes(32).toString('hex')}
function hash(t){return crypto.createHash('sha256').update(String(t)).digest('hex')}
function paymentOptions(env=process.env){return[{id:'stripe',label:'Card / Stripe',url:env.STRIPE_CHECKOUT_URL||''},{id:'paypal',label:'PayPal',url:env.PAYPAL_ME_URL||''},{id:'cashapp',label:'Cash App',url:env.CASHAPP_URL||''}].filter(x=>x.url)}
module.exports={validateEvent,googleCalendarUrl,ics,deposit,pinOk,token,hash,paymentOptions};
