# Services media

The offer gallery uses redacted previews and PDFs. These retain funding amounts while concealing birthday, department and private contact information.

Media sources live in `data/service_media/`. Hugo decodes the chunks and publishes ordinary image/PDF files through `layouts/partials/service-media.html`. The public pages link to these files under `uploads/`.

To replace a preview or PDF, upload an already-redacted file with the same name to `static/uploads/`. That file takes precedence over the encoded fallback. The original offer-letter paths are also published from the redacted PDF to preserve existing website links.

Only upload already-redacted documents as public previews. Website copies are generated from these sources; this does not erase originals from Git history. Previously committed originals require separate history cleanup if they must be removed entirely.

Enquiry forms use FormSubmit and the recipient address `liyoumin@ufl.edu`. Recipient confirmation is required on first use. Zoom consultation bookings use the existing scheduler and its configured email and payment redirect settings.
