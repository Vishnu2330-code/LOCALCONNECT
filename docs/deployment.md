# LOCALCONNECT — Production Deployment & Environment Guide

## 1. Local Development Services (Ubuntu Linux)
- **Web App (Customer & Provider):** `http://localhost:5173`
- **Admin Console:** `http://localhost:5174`
- **Backend REST API:** `http://localhost:5000`
- **Swagger Documentation:** `http://localhost:5000/api/docs`
- **MongoDB Database:** `mongodb://127.0.0.1:27018/localconnect`

## 2. Production Web Hosting (Vercel / Netlify)
The React web applications are built into static bundles:
```bash
# Build Consumer Web Portal
npm run build:web

# Build Admin Web Portal
npm run build:admin
```
The output folders `apps/web/dist` and `apps/admin/dist` can be deployed to static hosting with SPA rewrites (`/*` -> `/index.html`).

## 3. Production Backend Deployment
The Express backend requires a persistent Node.js environment supporting WebSockets:
- Use PM2 or Docker container:
  ```bash
  pm2 start server/src/server.js --name "localconnect-api"
  ```
- Configure Nginx reverse proxy with SSL (Let's Encrypt):
  ```nginx
  location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
  }
  ```

## 4. Android Mobile Build (Expo Application Services - EAS)
Configure EAS credentials in `apps/mobile/eas.json`:
```bash
# Generate preview Android APK
cd apps/mobile
npx eas build -p android --profile preview

# Generate Google Play App Bundle (AAB)
npx eas build -p android --profile production
```
