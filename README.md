# Hostinger MySQL Connectivity Tester (Express)

Small Express + UI app to test MySQL connection for Hostinger-hosted databases.

## 1) Install

```bash
npm install
```

## 2) Configure

```bash
cp .env.example .env
```

Fill `.env` values OR enter credentials in the UI.

## 3) Run

```bash
npm start
```

Open `http://localhost:3000`.

## Deploy to Hostinger

1. Upload files to your Node.js app directory.
2. Run `npm install` on Hostinger terminal.
3. Set startup file to `server.js`.
4. Add environment variables in Hostinger if you don't want to type credentials each time.
5. Ensure your Hostinger MySQL user allows remote access from your Node app host.
