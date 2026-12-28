# RoleWeaves-GENAI 

**AI-Powered Job Interview Preparation Platform**

RoleWeaves is an AI-powered interview preparation platform that helps candidates prepare for their desired job roles through resume analysis, skill gap identification, and personalized preparation plans.

## ✨ Features

- **Resume Upload:** Upload your resume for AI-powered analysis.
- **Job Description Analysis:** Compare your profile with your target job description.
- **Match Score:** Get an estimated profile-to-job match score.
- **Skill Gap Analysis:** Identify skills that need improvement.
- **Personalized Preparation Plan:** Receive a structured preparation roadmap.
- **Interview Reports:** Generate and access personalized interview reports.
- **PDF Export:** Download generated interview reports.
- **User Authentication:** Register and log in securely using JWT authentication.

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- SCSS
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Google Gemini AI
- Puppeteer

## 📂 Project Structure

```text
RoleWeaves-GENAI/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── interview.controller.js
│   │   │
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   └── file.middleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── blacklist.model.js
│   │   │   ├── interviewReport.model.js
│   │   │   └── user.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   │
│   │   ├── services/
│   │   │   ├── ai.service.js
│   │   │   └── temp.js
│   │   │
│   │   ├── .env
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── Neon Coding Bear at Work.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── components/
│   │   │   │   │   └── Protected.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useAuth.js
│   │   │   │   ├── pages/
│   │   │   │   │   ├── Login.jsx
│   │   │   │   │   └── Register.jsx
│   │   │   │   ├── services/
│   │   │   │   │   └── auth.api.js
│   │   │   │   ├── auth.context.jsx
│   │   │   │   └── auth.form.scss
│   │   │   │
│   │   │   └── interview/
│   │   │       ├── hooks/
│   │   │       │   └── useInterview.js
│   │   │       ├── pages/
│   │   │       │   ├── Home.jsx
│   │   │       │   └── Interview.jsx
│   │   │       ├── services/
│   │   │       │   └── interview.api.js
│   │   │       └── style/
│   │   │           ├── home.scss
│   │   │           └── interview.scss
│   │   │
│   │   ├── style/
│   │   │   └── button.scss
│   │   │
│   │   ├── App.jsx
│   │   ├── app.routes.jsx
│   │   ├── main.jsx
│   │   └── style.scss
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ManpreetSodhi06/RoleWeaves-GENAI.git

cd RoleWeaves-GENAI
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the localhost URL provided by Vite.

## 🔐 Environment Variables

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | JWT authentication secret |
| GOOGLE_GENAI_API_KEY | Google Gemini API key |

Never upload your actual `.env` file or expose your credentials.

## 🎯 Project Goal

To simplify interview preparation by combining AI-powered resume analysis, job matching, skill gap identification, and personalized preparation guidance in one platform.

---

**Built with using React, Node.js, Express, MongoDB and Gemini AI.**
