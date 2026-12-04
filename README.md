# Ruban Raj S — Personal Portfolio

Personal interactive portfolio built with **React (Vite)** in `frontend/`.

## Project Structure

```text
My Portfolio/
├── .github/workflows/deploy.yml # Automatic GitHub Pages deployment workflow
├── frontend/                    # React 19 + Vite app
│   ├── public/
│   │   ├── favicon.svg
│   │   └── RubanRaj_ATS_Resume.pdf
│   ├── src/
│   │   ├── components/
│   │   ├── data/resumeData.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Chennai Map.png
│   ├── header.jpg
│   ├── IBM Certificate.jpg
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── .gitignore
```

## Running Locally

```cmd
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Lint & Production Build

```cmd
cd frontend
npm run lint
npm run build
```

## Hosting on GitHub Pages

1. Push this repository (including `.github/workflows/deploy.yml`) to the `main` branch on GitHub.
2. On GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included [deploy.yml](.github/workflows/deploy.yml) workflow builds `frontend/dist` and deploys your site automatically.
