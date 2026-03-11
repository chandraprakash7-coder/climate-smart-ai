# Climate Smart AI 🌍
## Climate Aware Tree Plantation & Carbon Impact Tracker

A full-stack web application that helps users plant the right trees based on climate data, track their environmental impact, and calculate carbon offsets using AI and real-time weather data.

### Tech Stack
- **Frontend**: React + Vite, TailwindCSS, Framer Motion, Recharts, React Router, React Leaflet
- **Backend**: Node.js, Express.js
- **Maps**: Leaflet + OpenStreetMap
- **Weather**: OpenWeatherMap API (with mock fallback)

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm v9+

### 1. Install Dependencies

**Backend:**
```
cd backend
npm install
```

**Frontend:**
```
cd frontend
npm install
```

### 2. Configure Environment

Edit ackend/.env and add your OpenWeatherMap API key:
```
OPENWEATHER_API_KEY=your_api_key_here
```
> Free API keys available at https://openweathermap.org/api
> The app works without an API key using built-in mock data.

### 3. Run the Application

**Terminal 1 — Backend (port 5000):**
```
cd backend
npm run dev
```

**Terminal 2 — Frontend (port 3000):**
```
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 📁 Project Structure

```
root/
├── backend/
│   ├── server.js              # Express server entry point
│   ├── routes/                # API route definitions
│   ├── controllers/           # Request handlers
│   ├── services/              # Business logic
│   └── .env                   # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API client layer
│   │   ├── App.jsx            # Router setup
│   │   └── main.jsx           # Entry point
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/weather?city=Chennai | Current weather + forecast |
| POST | /api/recommend | Tree recommendations |
| POST | /api/predict | Survival prediction |
| POST | /api/carbon/calculate | Carbon offset calculation |
| POST | /api/carbon/tree | Add planted tree |
| GET | /api/carbon/trees | List planted trees |
| GET | /api/carbon/impact | Total carbon impact |
| GET | /api/carbon/analytics | Analytics data |
| GET | /api/carbon/climate-risk | Climate risk score |

## ✨ Features
- 🌤️ Real-time weather dashboard with 7-day forecast charts
- 🌳 AI-powered tree recommendation engine
- 📈 Tree survival prediction
- 🗺️ Interactive plantation map with GPS tracking
- ♻️ Carbon offset calculator with projections
- 💧 Smart watering alerts
- 📊 Analytics dashboard
- 🎯 Climate risk scoring
