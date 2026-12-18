# Book a Demo: backend notes

The page at `/book-a-demo` (`src/pages/BookDemo.jsx`) sends requests through the
site's existing contact worker, the same Cloudflare worker used by the homepage
helper (`src/hooks/contactService.js`). No account is needed.

## What the page sends

It sends `POST https://smartexpedite-contact.fbaghaeinaeini.workers.dev/api/contact`,
proxied as `/contact-api` on localhost, with the worker's existing JSON fields:

| Field | Value |
|---|---|
| `firstName`, `lastName` | Full name, split at the first space (`-` when only one name is given) |
| `email`, `phone`, `company` | Work email, phone number and company name (all required on the page) |
| `role` | `Other / Just have a question` (an existing option of the worker) |
| `message` | Starts with `Book a Demo: 15-minute Smart Expedite demo request`, then the job title, MC Number, preferred date and time with the US time zone (IANA name included), and the visitor's message |
| `website` | Honeypot, always empty for people |
| `captchaAnswer`, `captchaToken` | The worker's own arithmetic check (`GET /api/captcha`) |

The page shows **Demo request received** only when the worker answers HTTP 2xx
with `{"success": true}`. Any other answer shows the worker's error, or a
connection message, and the support email address. The Privacy Policy
acknowledgement is required on the page but is not sent, because the worker
has no field for it.

## What the existing worker does and does not cover

The worker's source is not in this repository, so the following is unverified
here. It should be confirmed against the worker:

- **Team notification:** expected, since this is how the helper's contact
  messages reach the team. Confirm that messages starting with `Book a Demo:`
  reach the sales inbox, or route them there.
- **Stored record:** unknown. If the worker only forwards email, demo requests
  are not saved anywhere else.
- **Confirmation email to the requester:** not known to exist. The page does
  not promise one.
- **Meeting invitation and access link:** not automated. The page says they
  follow once the team schedules the demo.

## Recommended backend work

1. Add a dedicated `POST /api/demo-request` to the worker, or a `website-api`
   endpoint in the platform's Internal app beside `website-api/reviews`, with
   structured fields:
   - `full_name`, `work_email`, `phone`, `company`, `job_title?`, `mc_number?`
   - `preferred_date?`, `preferred_time?`, `time_zone` (IANA)
   - `message?`, `privacy_acknowledged: true`, `submission_key` (UUID, for idempotency)
   - `captcha_token`, `captcha_answer`
2. Save each request with a status (new, scheduled, completed or declined) and
   a staff view, as the review queue does.
3. Notify the team (sales inbox or Slack) and send the requester a confirmation
   email from a verified sending domain.
4. Allow only the origins `https://smartexpedite.com` and
   `https://www.smartexpedite.com`, rate-limit by IP, and respond
   `{"success": true, "id": "<reference>"}`.
5. Optionally, connect a scheduling tool so the invitation and meeting link are
   sent when a slot is confirmed.

Once a dedicated endpoint exists, change `sendDemoRequest` in
`src/hooks/contactService.js` to post the structured fields. The page's success
handling does not need to change.
