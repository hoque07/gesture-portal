# Gesture Portal Deployment Guide

## Local Run

```bash
npm install
npm run dev
```

## Build Test

```bash
npm run build
```

## GitHub Push

```bash
git init
git add .
git commit -m "Initial version"
git branch -M main
git remote add origin https://github.com/hoque07/gesture-portal.git
git push -u origin main
```

## Enable GitHub Pages

GitHub repository → Settings → Pages → Build and deployment → Source → GitHub Actions

## Expected Live Link

```text
https://hoque07.github.io/gesture-portal/
```

## Camera Note

Camera access usually works only on `localhost` or HTTPS. GitHub Pages uses HTTPS, so webcam permission will work after the site is live.

## Windows Install Fix

If `npm install` fails because of a locked `node_modules` folder, close VS Code terminals, stop Node processes, delete `node_modules`, then run `npm install` again.
