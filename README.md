# Hostinger MySQL Connectivity Tester (Express)

Small Express + UI app to test MySQL connection for Hostinger-hosted databases.

## 1) Install

```bash
npm install
```

## 2) Build (required for Hostinger)

```bash
npm run build
```

Build output:
- **Target folder:** `dist/`
- **Entry file:** `dist/server.js`

## 3) Configure

```bash
cp .env.example .env
```

Fill `.env` values OR enter credentials in the UI.

## 4) Run

```bash
npm start
```

Open `http://localhost:3000`.

## Local development (without build)

```bash
npm run dev
```

## Deploy to Hostinger

1. Upload files to your Node.js app directory.
2. Run `npm install` on Hostinger terminal.
3. Run `npm run build`.
4. Set startup file to `dist/server.js`.
5. Add environment variables in Hostinger if you don't want to type credentials each time.
6. Ensure your Hostinger MySQL user allows remote access from your Node app host.
