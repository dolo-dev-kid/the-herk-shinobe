const t=require('node:test'),a=require('node:assert'),c=require('../lib/core');
t('event validation',()=>{a.ok(c.validateEvent({}).length);a.equal(c.validateEvent({title:'Show',date:'2027-01-01'}).length,0)});
t('ics + google',()=>{const e={id:'1',title:'Show, Live',date:'2027-01-01T20:00:00Z',venue:'Club'};a.match(c.ics([e]),/BEGIN:VEVENT/);a.match(c.googleCalendarUrl(e),/calendar\.google\.com/)});
t('deposit pin token',()=>{a.equal(c.deposit(1000),500);a.ok(c.pinOk('1234','1234'));a.ok(!c.pinOk('x','1234'));a.equal(c.hash(c.token()).length,64)});
t('payment options env only',()=>{a.equal(c.paymentOptions({CASHAPP_URL:'https://cash.app/$x'}).length,1);a.equal(c.paymentOptions({}).length,0)});
