# Fynkrew website

Run npm ci and npm run dev. Open http://localhost:3000. The employer app runs separately on http://localhost:5173. Set EMPLOYER_ORIGIN in .env.local if the employer URL differs. Use the same value in the shell when running npm test.

For deployment set EMPLOYER_ORIGIN to the full HTTPS origin of the employer app before running npm run build. Deploy only out/ to the public host with directory index support. Do not publish a build containing localhost links. No API proxy, login cookies or credentials are required. Keep the employer host and public host distinct.

Run npm test after building. The browser checks use Edge by default. Set BROWSER_CHANNEL for another installed Chromium channel. Public resources include /guide/, /Fynkrew-Employer-Guide.html and /Fynkrew-Employer-Guide.pdf.
