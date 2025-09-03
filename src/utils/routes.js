/* eslint-disable no-unused-vars */
import axios from "axios";

const OPENWEATHER_KEY ="9617cdf6b341a330cd1e33928dee8ee7"

// Fetch routes from OSRM
export const fetchRoutes = async (start, end) => {
  try {
    const res = await axios.get(
      `https://router.project-osrm.org/route/v1/driving/${start.lon},${start.lat};${end.lon},${end.lat}?overview=false&alternatives=true`
    );

    return res.data.routes.map((route, idx) => {
      const expectedDuration = route.distance / 50 * 60; // Assume avg 50 km/h speed in mins
      const congestion = route.duration / 60 - expectedDuration; // mins difference
      return {
        name: `Route ${idx + 1}`,
        distance: (route.distance / 1000).toFixed(1) + " km",
        duration: Math.round(route.duration / 60) + " mins",
        geometry: route.geometry,
        start: start,
        end: end,
        estimatedCongestion: Math.max(0, Math.round(congestion)) // traffic score proxy
      };
    });
  } catch (err) {
    console.error("Route fetching error:", err);
    return [];
  }
};

// Fetch weather using OpenWeatherMap
export const fetchWeather = async ({ lat, lon }) => {
  try {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}&units=metric`
    );
    return {
      temp: res.data.main.temp,
      condition: res.data.weather[0].main
    };
  } catch (err) {
    console.error("Weather error:", err);
    return null;
  }
};

// Fetch crime (mock)
export const fetchCrime = async ({ lat, lon }) => {
  return Math.floor(Math.random() * 6);
};

// Fetch traffic (approximated from OSRM route duration vs expected)
export const fetchTraffic = async (route) => {
  if (!route) return 0;
  return route.estimatedCongestion || 0; // higher = worse traffic
};

// Calculate safety score combining weather, crime, and traffic
export const calculateSafetyScore = async (route) => {
  if (!route || !route.start) return 50;

  const weather = await fetchWeather(route.start);
  const crime = await fetchCrime(route.start);
  const traffic = await fetchTraffic(route);

  let score = 100;

  // Penalize weather
  if (weather) {
    if (["Rain", "Snow", "Thunderstorm"].includes(weather.condition)) score -= 20;
    if (weather.temp < 0 || weather.temp > 40) score -= 10;
  }

  // Penalize crime
  score -= crime * 10;

  // Penalize traffic
  score -= traffic * 5;

  return Math.max(0, Math.round(score));
};
