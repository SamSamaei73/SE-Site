# Website reviews

The marketing site uses the public platform endpoint on smartexpedite.app and, on localhost, the same-origin path `/website-api/reviews`. The implementation lives in the Smart Expedite platform repository under `internal/website_reviews`. Its Internal queue is at `/admin/ops/website-reviews/`, linked from review moderation and guarded by the existing SUPER_ADMIN session policy.

For an isolated localhost preview, run these from the platform’s `internal` directory with Django 5.2 installed. The preview uses its own SQLite database outside the web root.

```sh
export DJANGO_SETTINGS_MODULE=website_reviews.local_settings
python manage.py migrate
python manage.py runserver 127.0.0.1:8799
```

Vite forwards only the public endpoint to port 8799. For the local staff queue at `http://127.0.0.1:8799/ops/website-reviews/`, create a named preview administrator with `python manage.py createsuperuser` using the same settings. The preview login is separate from platform staff sessions.

When releasing, use the platform’s reviewed PostgreSQL batch `website_reviews_20261210_v1`. The platform nginx configuration forwards the exact public endpoint to Internal with request throttling and without credentials. The public API accepts browser requests from the two official marketing origins. Leave the staff queue behind the existing Internal login. The local preview requires no production credentials.

Submissions require firsthand/publication consent and a private verification email. Submitters choose their role. Moderators can use email to verify authenticity and record decisions; there is no automatic “verified customer” badge. Missing permission on the original testimonials is documented in [the inventory](legacy-carrier-testimonials.md).
