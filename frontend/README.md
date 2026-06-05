# AirSense Frontend

Production-ready React frontend for AirSense Air Quality Monitoring Platform.

## Features

- Real-time air quality monitoring
- Advanced analytics with Chart.js
- City comparison
- User authentication with JWT
- Responsive design with Tailwind CSS
- Protected routes
- Dashboard with statistics
- Historical data tracking

## Tech Stack

- React 18 + Vite
- React Router DOM
- Tailwind CSS
- Axios
- Chart.js & React ChartJS 2
- Context API for state management

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── services/        # API services
├── context/         # Auth context
├── hooks/           # Custom React hooks
├── utils/           # Utility functions
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Installation

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Build

```bash
npm run build
```

## Environment Variables

Create a `.env` file with:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## API Integration

The frontend connects to the backend API at `http://localhost:5000/api`

### Available Endpoints

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /airquality` - Get air quality records
- `GET /analytics/monthly` - Monthly analytics
- `GET /analytics/top-polluted` - Top polluted cities
- `GET /analytics/least-polluted` - Least polluted cities
- `GET /analytics/pollutants` - Pollutant distribution

## Authentication

- Uses JWT tokens stored in localStorage
- Automatic token refresh in request interceptors
- Protected routes redirect to login if not authenticated

## Features

### Dashboard
- Total records count
- Average AQI calculation
- Worst and best AQI cities
- Recent AQI records

### Analytics
- Monthly AQI trend chart
- Top 10 polluted cities
- Top 10 least polluted cities
- Pollutant distribution chart

### City Details
- City air quality search
- Historical records table
- AQI trend chart
- Pollutant breakdown

### Compare Cities
- Compare AQI metrics
- Visual comparison charts
- Multiple pollutants

## License

This project is part of the AirSense Platform.
