# Admin / booking / email / calendar
Admin: /admin.html, PIN = ADMIN_PIN in Render env only. Add/edit/delete events, view bookings.
Events: /events.html, ICS subscribe /api/calendar.ics (Google/Apple/Outlook), per-event Google Calendar link.
Booking: /booking.html pre-reserve, 50% deposit due, payment options from env links (Stripe/PayPal/Cash App), webhook POST /api/payment/webhook HMAC x-signature with PAYMENT_WEBHOOK_SECRET updates status. No fake checkout, no card collection.
Email: BOOKING_EMAIL notified on booking; fan signup /signup.html sends verification link via SMTP_* or EMAIL_WEBHOOK_URL; PUBLIC_URL must be live site URL for links.
Data: MongoDB if MONGODB_URI set (collections events/bookings/users), else data.json file fallback (ephemeral on Render free).

## Admin password (Joshua Byrd)
First login at /admin.html: temporary PIN (ADMIN_PIN in Render) + create own password (8+ chars).
Password stored scrypt-hashed only (Mongo `admin` collection / data.json fallback), setup locks after one use — second setup refused, temporary PIN stops working. Login sessions: HttpOnly cookie, token hashed at rest, 7-day expiry, logout revokes.
Reset if forgotten: delete `admin` doc in Mongo (or admin field in data.json) + set new ADMIN_PIN in Render, then first-login setup runs again.
