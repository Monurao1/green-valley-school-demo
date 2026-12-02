# Green Valley School - Smart School Demo (by Brandzivio)

Pure static site: HTML + CSS + JS. No database, no backend, no build step.
All data is fake and lives only in the visitor's own browser (localStorage).

## Run locally
    cd school-demo
    python -m http.server 8090      -> open http://localhost:8090

## Go live
Upload the folder contents (index.html, style.css, app.js and the other .html files) to a hosting folder
or subdomain (e.g. school.brandzivio.com -> public_html/school). Nothing else to configure.

## Demo logins
Teacher: teacher / demo123     Admin: admin / demo123
Roll numbers for results: 1042 (Aarav), 1043, 1044, 1045

## Real vs simulated
Real: forms, fee table, attendance toggles, notice counter, downloadable PDFs (receipt + report card).
Simulated: WhatsApp messages (shown in the "Parent ka phone" panel), UPI payment (no money moves).
Edit CONTACT at the top of app.js to change the phone / links.
