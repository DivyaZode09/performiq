# PerformIQ — 360° Performance Management Platform

![PerformIQ Logo](https://performiq.onrender.com/favicon.ico)

**A structured, fair, and data-driven employee performance review platform built for modern HR teams.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-performiq.onrender.com-2a3f54?style=for-the-badge&logo=render)](https://performiq.onrender.com)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)]()

 📌 Overview
**PerformIQ** is a full-stack web application that enables organizations to manage end-to-end employee performance review cycles — from self-assessments and peer reviews to analytics and goal tracking. It brings clarity, structure, and fairness to performance evaluations using a 360° feedback approach.

 ✨ Features
- 🔄 **360° Review Cycles** — Quarterly and custom review cycles with full lifecycle management
- 📝 **Self Assessments** — Employees rate themselves across weighted competencies with optional comments
- 👥 **Peer Reviews** — Structured peer-to-peer feedback system
- 📊 **Analytics Dashboard** — Performance trend charts tracking Manager Score, Overall, and Self Score over time
- 🎯 **Goals & OKRs** — Track individual and team goal completion rates
- ⚙️ **HR Configuration** — Admins can create and manage competency frameworks with custom weights
- 🏆 **Top Performers Leaderboard** — Real-time ranking of top-performing employees
- 🔔 **Notifications** — In-app notification system for review reminders and updates

---

🖥️ Screenshots

<img width="1365" height="713" alt="Screenshot 2026-05-21 150853" src="https://github.com/user-attachments/assets/57ea3afa-7d0b-4129-8323-c8aa237a7930" />
<img width="1365" height="633" alt="Screenshot 2026-05-21 151008" src="https://github.com/user-attachments/assets/5af1390c-8d74-4dc0-b6b8-a1ff77186246" />
<img width="1345" height="711" alt="Screenshot 2026-05-21 150932" src="https://github.com/user-attachments/assets/0652fce7-9aba-44de-b59e-b62d0b590f8d" />
AI assistant: <img width="65" height="85" alt="Screenshot 2026-05-21 151048" src="https://github.com/user-attachments/assets/77353dbc-c0a2-4cb0-9784-447624241f6f" />


### Dashboard
The main landing page gives a quick summary of performance activity:
- **8 Reviews Completed** with a top performance rating of **4.7 Overall**
- **Goal Success Rate** card with motivational prompt
- **Performance Trend Chart** showing score progression over time
- **Top Performers Panel** with live leaderboard (e.g. Bessie Cooper – 4.8, Albert Flores – 4.7)


 HR Configuration
Admin panel for managing competency frameworks:
- Create new competency frameworks (e.g. *Engineering Competency Framework 2026*)
- Define competencies with weights and applicable roles (employee, manager)
- Edit or delete existing frameworks.
- 
  🗂️ Navigation Structure
HOME
  └── Dashboard

REVIEWS
  ├── Review Cycles
  ├── Self Assessment
  ├── Peer Reviews
  └── Evaluations

TRACKING
  ├── Goals & OKRs
  └── Analytics

ADMIN
  └── HR Config
  
 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js (Single Page Application) |
| Hosting | Render |
| Auth | Role-based (HR, Manager, Employee) |
| UI Design | Custom CSS, responsive dark sidebar layout |

 🚀 Getting Started

### Prerequisites
- Node.js >= 16
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/DivyaZode09/performiq.git

# Navigate to the project directory
cd performiq

# Install dependencies
npm install

# Start the development server
npm start
```
The app will run at `http://localhost:3000`.

### Build for Production

```bash
npm run build
🌐 Live Demo

🔗 **[https://performiq.onrender.com](https://performiq.onrender.com)**

> **Login Role:** HR · Human Resources, manager , Employee.👩‍💻 Author
**Divya Zode**
- GitHub: [@DivyaZode09](https://github.com/DivyaZode09)
📄 License
This project is licensed under the MIT License.
  Made with ❤️ by Divya subhash Zode.
