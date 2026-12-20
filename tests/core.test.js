const t=require('node:test'),a=require('node:assert'),c=require('../lib/core');
t('event validation',()=>{a.ok(c.validateEvent({}).length);a.equal(c.validateEvent({title:'Show',date:'2027-01-01'}).length,0)});
t('ics + google',()=>{const e={id:'1',title:'Show, Live',date:'2027-01-01T20:00:00Z',venue:'Club'};a.match(c.ics([e]),/BEGIN:VEVENT/);a.match(c.googleCalendarUrl(e),/calendar\.google\.com/)});
t('deposit pin token',()=>{a.equal(c.deposit(1000),500);a.ok(c.pinOk('1234','1234'));a.ok(!c.pinOk('x','1234'));a.equal(c.hash(c.token()).length,64)});
t('payment options env only',()=>{a.equal(c.paymentOptions({CASHAPP_URL:'https://cash.app/$x'}).length,1);a.equal(c.paymentOptions({}).length,0)});
const auth=require('../lib/admin-auth');
t('admin setup once then locked, hashed only',()=>{
  const r=auth.setupAdminPassword(null,{pin:'1234',password:'my-own-pass'},'1234');
  a.ok(r.admin.locked);a.ok(!JSON.stringify(r.admin).includes('my-own-pass'));
  a.ok(auth.verifyPassword('my-own-pass',r.admin));a.ok(!auth.verifyPassword('wrong-pass',r.admin));
  a.equal(auth.setupAdminPassword(r.admin,{pin:'1234',password:'second-pass'},'1234').code,409);
  a.equal(auth.setupAdminPassword(null,{pin:'nope',password:'my-own-pass'},'1234').code,401);
  a.equal(auth.setupAdminPassword(null,{pin:'1234',password:'short'},'1234').code,400);
});
t('admin sessions hashed, expiry, revoke',()=>{
  const {raw,session,sessions}=auth.createSession([]);
  a.ok(!JSON.stringify(session).includes(raw));a.ok(auth.sessionOk(sessions,raw));
  a.ok(!auth.sessionOk(sessions,raw,Date.now()+8*86400e3));
  a.ok(!auth.sessionOk(auth.revokeSession(sessions,raw),raw));
});
t('admin setup fail-closed when ADMIN_PIN blank',()=>{a.equal(auth.setupAdminPassword(null,{pin:'',password:'my-own-pass'},'').code,503);a.equal(auth.setupAdminPassword(null,{password:'my-own-pass'},undefined).code,503)});
