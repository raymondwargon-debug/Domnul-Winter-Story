# DOMNUL: Winter Night — Discord Edition

Application ID: `1576274255711043756`. Based on desktop Comic Branch: Finale 0.10.25. Four original characters, original gameplay, all assets and finale. No account authentication, bot token, client secret or backend is used. The SDK initializes a READY handshake only in a Discord Activity frame. No shared scores or multiplayer.

## Deployment
1. Create a new public GitHub repository. For the simplest root URL mapping, use `<your-github-username>.github.io` **only if you do not already have a site at that address**. Do not overwrite an existing site. Otherwise use a dedicated HTTPS static hosting origin or verify that the Discord mapping accepts the project path.
2. Upload all the contents of this folder (including `.github/workflows/deploy.yml`) to the repository's main branch. GitHub Desktop or `git add .` preserves hidden directories.
3. In repository Settings → Pages → Build and deployment, select GitHub Actions. In Actions run Deploy DOMNUL to GitHub Pages (or push to main). Open the URL shown by the successful deployment.
4. Discord Developer Portal → application 1576274255711043756 → Activities → URL Mappings: prefix `/`, target the deployed HTTPS host without the scheme (e.g. `YOURNAME.github.io`). Save. Activities → Settings → Enable Activities. Enable desktop/web platforms if prompted.
5. On desktop Discord enable Developer Mode (User Settings → Advanced), launch from the App Launcher in a server with fewer than 25 members. Invite testers using the portal if necessary. Public access requires verification.

## Local test
Run `python -m http.server 8000 --directory site` and open http://localhost:8000. The game works without the SDK in a normal browser; to build the SDK bridge run `npm install` and `npm run build` first. The official SDK must be downloaded by npm at build time. The Discord handshake must be tested in Discord after deployment.

## Release checklist
Test all characters, keyboard focus, audio, resizing, and finale inside Discord. Verify your right to distribute all included assets. Add required privacy/terms and age rating information before requesting verification. The local high score is browser-local only; storage may be restricted in Discord.
