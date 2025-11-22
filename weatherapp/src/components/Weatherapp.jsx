import "./Weatherapp.css";
import search from "../assets/search.png";
import clear from "../assets/clear.png";
import cloud from "../assets/cloud.png";
import drizzle from "../assets/drizzle.png";
import humidity from "../assets/humidity.png";
import rain from "../assets/rain.png";
import snow from "../assets/snow.png";
import wind from "../assets/wind.png";
import { useEffect, useRef, useState } from "react";

const Weatherapp = () => {
  const inputRef = useRef(null); // changed: initialize with null
  const [weatherdata, setWeatherdata] = useState({}); // changed: use object instead of array
  const icons = {
    "01d": clear,
    "01n": clear,
    "02d": cloud,
    "02n": cloud,
    "03d": cloud,
    "03n": cloud,
    "04d": drizzle,
    "04n": drizzle,
    "09d": rain,
    "09n": rain,
    "10d": rain,
    "10n": rain,
    "13d": snow,
    "13n": snow,
  };
  const apikey = "387848a3f7e22b766b2dce7c3f27c3a5";
  const searchCity = async (city) => {
    try {
      const path = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`;
      const response = await fetch(path);
      const data = await response.json();
      const weathericon = icons[data.weather[0].icon];
      setWeatherdata({
        Humidity: data?.main?.humidity,
        Wind: data?.wind?.speed,
        Temprature: data?.main?.temp,
        Location: data.name,
        Icon: weathericon,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    searchCity("Kolkata");
  }, []);
  console.log(weatherdata);

  return (
    <>
      <div className="weather">
        <div className="search-bar">
          <input type="text" placeholder="Search" ref={inputRef} />
          <img
            src={search}
            alt=""
            onClick={() => searchCity(inputRef.current?.value)}
          />
        </div>

        {/* render icon with fallback to `clear` so src is never undefined */}
        <img
          src={weatherdata.Icon ?? clear}
          alt="Weather Icon"
          className="icon"
        />

        <p className="temp">{weatherdata.Temprature ?? "--"}°C</p>
        <p className="country">{weatherdata.Location ?? ""}</p>
        <div className="data">
          <div className="col">
            <img src={wind} alt="" />
            <p>{weatherdata.Wind ?? "--"}Km/h</p>
            <span>Wind</span>
          </div>
          <div className="col">
            <img src={humidity} alt="" />
            <p>{weatherdata.Humidity ?? "--"}%</p>
            <span>Humidity</span>
          </div>
        </div>
      </div>
    </>
  );
};
export default Weatherapp;
