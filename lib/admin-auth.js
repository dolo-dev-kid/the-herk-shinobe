const crypto=require('crypto');
const {pinOk,token,hash}=require('./core');
// Admin first-login: temporary ADMIN_PIN -> create own password ONCE -> locked.
// Password stored only as scrypt hash+salt. Sessions stored only as sha256 hash.
function hashPassword(password){
  const salt=crypto.randomBytes(16).toString('hex');
  const passwordHash=crypto.scryptSync(String(password),salt,64).toString('hex');
  return {salt,passwordHash,algo:'scrypt'};
}
function verifyPassword(password,admin){
  if(!admin||!admin.passwordHash||!admin.salt||!password)return false;
  const got=crypto.scryptSync(String(password),admin.salt,64);
  const want=Buffer.from(admin.passwordHash,'hex');
  return got.length===want.length&&crypto.timingSafeEqual(got,want);
}
function setupRequired(admin){return !(admin&&admin.passwordHash&&admin.locked)}
function validateNewPassword(pw){
  if(!pw||String(pw).length<8)return 'password must be at least 8 characters';
  return null;
}
// Returns {admin} on success or {error,code}. One-time: refuses if already locked.
function setupAdminPassword(admin,{pin,password}={},expectedPin){
  if(!setupRequired(admin))return {error:'admin password already set and locked',code:409};
  if(!expectedPin)return {error:'admin setup not configured yet',code:503};
  if(!pinOk(pin,expectedPin))return {error:'temporary admin PIN required for first setup',code:401};
  const err=validateNewPassword(password);if(err)return {error:err,code:400};
  return {admin:{...hashPassword(password),locked:true,mustChange:false,createdAt:new Date().toISOString()}};
}
function createSession(sessions=[],now=Date.now()){
  const raw=token();
  const session={id:crypto.randomUUID(),tokenHash:hash(raw),createdAt:new Date(now).toISOString(),expiresAt:now+7*86400e3};
  return {raw,session,sessions:[...sessions.filter(s=>s.expiresAt>now),session]};
}
function sessionOk(sessions=[],raw,now=Date.now()){
  if(!raw)return false;const h=hash(raw);
  return sessions.some(s=>s.tokenHash===h&&s.expiresAt>now);
}
function revokeSession(sessions=[],raw){const h=hash(raw||'');return sessions.filter(s=>s.tokenHash!==h)}
module.exports={hashPassword,verifyPassword,setupRequired,validateNewPassword,setupAdminPassword,createSession,sessionOk,revokeSession};
