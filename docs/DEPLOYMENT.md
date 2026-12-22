# Deployment

Use the Vercel Next.js preset with the repository root, Node 22, npm ci and npm run build. Vercel deployments automatically use the deployment hostname for previews and the project hostname for production. Set SITE_URL to override this with a custom HTTPS origin. This value determines canonical, sitemap, structured data and social URLs. Its local fallback is http://localhost:3000. Rebuild after a domain change.

Run the README checks first. Confirm public résumé wording, institutional disclosure and rights for demonstration assets. Exclude .audit, output, personal PDFs and local logs. Only publish after owner approval. Test /, all /work routes, /robots.txt, /sitemap.xml, /cover.png and the PDF from the chosen domain. Re-run Lighthouse over HTTPS. Roll back via Vercel's previous deployment if checks regress.
