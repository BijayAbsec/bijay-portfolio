# Senior .NET Developer & AI Engineer Portfolio

A responsive, modern dark portfolio built with React, Vite, and plain CSS. No backend or database is required.

## 1. Requirements
- Node.js 20 or later (LTS recommended)
- npm
- Git (optional, for GitHub deployment)

Check your installation:
```bash
node -v
npm -v
```

## 2. Run locally
Extract the ZIP, open this folder in Visual Studio Code or Visual Studio, then run:
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## 3. Personalize before publishing
Open `src/App.jsx` and update the `profile` object:
- `name`
- `email`
- `github`
- `linkedin`
- `experience`
- `location`

Also update the experience dates, role details, and project descriptions so they accurately describe your work. The sample projects are portfolio summaries; do not imply features are complete unless you have implemented them.

### Add your professional photo
The current hero uses a BB initials placeholder because a real personal photo was not supplied.
1. Add your own professional headshot to `public/profile.jpg`.
2. In `src/App.jsx`, find `<div className="profile-initials">BB</div>` and replace it with:
   `<img className="headshot" src="/profile.jpg" alt="Bijay Behera" />`
3. Add this CSS rule to `src/styles.css`:
   `.headshot{width:100%;height:100%;object-fit:cover;object-position:center 25%;border-radius:13px}`
4. Remove the `photo-hint` element if desired.

### Add your resume
Copy your PDF resume to `public/resume.pdf`. The Resume link downloads `/resume.pdf`.
If you do not want to publish a resume yet, remove the Resume link from the navigation.

## 4. Production build
```bash
npm run build
npm run preview
```
Vite creates the production website in `dist/`.

## 5. Deploy to Vercel
1. Create a GitHub repository, for example `senior-dotnet-ai-portfolio`.
2. In this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Create developer portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/senior-dotnet-ai-portfolio.git
   git push -u origin main
   ```
3. Sign in to Vercel with GitHub.
4. Select **Add New → Project**, import the repository.
5. Vercel should detect Vite automatically. Confirm:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Select **Deploy**. Vercel will provide your public URL.
7. Future pushes to `main` trigger a new deployment.

## 6. Before sharing with recruiters
- Replace the placeholder email, GitHub, and LinkedIn URLs.
- Add your own photo and current resume.
- Verify your years of experience and employment dates.
- Add real GitHub links for each project where public code is available.
- Check the site on mobile and desktop.
- Do not publish confidential employer code, patient data, API keys, or private information.

## Project structure
```text
senior-dotnet-ai-portfolio/
├── public/
│   └── (add profile.jpg and resume.pdf)
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```
