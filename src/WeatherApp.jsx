import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_KEY } from './apiKey';
import {
  IconWind,
  IconDropletHalfFilled,
  IconMapPinFilled,
  IconSearch,
} from '@tabler/icons-react';
import dayjs from 'dayjs';

import './WeatherApp.css';

// Images
import sunny from './assets/images/sunny.png';
import cloudy from './assets/images/cloudy.png';
import rainy from './assets/images/rainy.png';
import snowy from './assets/images/snowy.png';
import loading from './assets/images/loading.gif';

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Weather image mapping
const weatherImages = {
  Clear: sunny,
  Clouds: cloudy,
  Rain: rainy,
  Drizzle: rainy,
  Thunderstorm: rainy,
  Snow: snowy,
  Mist: cloudy,
  Smoke: cloudy,
  Haze: cloudy,
  Fog: cloudy,
};

// Background color mapping
const backgroundImages = {
  Clear: 'linear-gradient(to right, #56ccf2, #2f80ed)',
  Clouds: 'linear-gradient(to right, #757f9a, #d7dde8)',
  Rain: 'linear-gradient(to right, #000046, #1cb5e0)',
  Drizzle: 'linear-gradient(to right, #000046, #1cb5e0)',
  Thunderstorm: 'linear-gradient(to right, #141e30, #243b55)',
  Snow: 'linear-gradient(to right, #83a4d4, #b6fbff)',
  Mist: 'linear-gradient(to right, #606c88, #3f4c6b)',
  Smoke: 'linear-gradient(to right, #606c88, #3f4c6b)',
  Haze: 'linear-gradient(to right, #606c88, #3f4c6b)',
  Fog: 'linear-gradient(to right, #606c88, #3f4c6b)',
};

const WeatherApp = () => {
  const [city, setCity] = useState('New Delhi');
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchResult();
  }, [city]);

  const fetchResult = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(BASE_URL, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric',
        },
      });
      setData(response.data);
    } catch (error) {
      setData({ notFound: true });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setCity(e.target.value);
  };

  const handleEnterPress = (e) => {
    if (e.key === 'Enter') fetchResult();
  };

  const weatherName = data?.weather?.[0]?.main ?? 'Clear';
  const backgroundImage =
    backgroundImages[weatherName] || backgroundImages.Clear;
  const date = dayjs().format('DD MMM, YY');

  return (
    <div className="container" style={{ backgroundImage }}>
      <div
        className="weather-app"
        style={{
          backgroundImage: backgroundImage.replace('to right', 'to top'),
        }}
      >
        <h1>Weather App</h1>

        <div className="search">
          <div className="search-top">
            <IconMapPinFilled />
            <p>{city}</p>
          </div>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Enter city"
              onChange={handleInputChange}
              onKeyDown={handleEnterPress}
            />
            <IconSearch />
          </div>
        </div>

        {isLoading ? (
          <img className="loader" src={loading} alt="Loading" />
        ) : data?.notFound ? (
          <p className="error">City not found</p>
        ) : (
          <>
            <div className="weather">
              <img
                className="loader"
                src={weatherImages[weatherName] || sunny}
                alt={weatherName}
              />

              <p className="weather-type">{weatherName}</p>

              <h1 className="weather-temp">
                {Math.floor(data?.main?.temp)}°C
              </h1>
            </div>

            <div className="weather-date">{date}</div>

            <div className="weather-data">
              <div>
                <IconDropletHalfFilled />
                <h4>Humidity</h4>
                <p>{data?.main?.humidity}%</p>
              </div>

              <div>
                <IconWind />
                <h4>Wind</h4>
                <p>{data?.wind?.speed} m/s</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;





