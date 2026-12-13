MDS Engineering Works

The website uses React, React Router and Vite. Internal page navigation does not
reload the site. Clean URLs can be opened directly; older .html links redirect
to the matching clean URL.

The language switch in the navigation offers English and Urdu. Urdu pages use
right-to-left layout and Urdu typography. The home and oil-expeller pages share
the teal palette; chakki pages retain their green palette.

Development:
  npm install
  npm run dev

Production build:
  npm run build

The static site output is written to dist/. Deploy the contents of dist/ to the
web server's document root. Do not deploy the repository root: index.html there
loads /src/main.jsx for Vite development, and static web servers cannot run that
uncompiled JSX source. The build output's index.html instead loads compiled
JavaScript and CSS from dist/assets/.

GitHub Pages deployment:
  In repository Settings > Pages, set the source to GitHub Actions.
  The workflow in .github/workflows/pages.yml builds on pushes to master and
  publishes dist/. It copies CNAME into the artifact to preserve the custom
  domain. Cloudflare access is not needed for this GitHub Pages deployment.
