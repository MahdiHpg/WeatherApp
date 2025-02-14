import React, { useEffect } from "react";
import "./ShowWeatherInfo.css";
import clear from "../../../public/images/clear.jpg";
import few_clouds from "../../../public/images/few_clouds.jpg";
import mist from "../../../public/images/mist.jpg";
import rainy from "../../../public/images/rainy.jpg";
import scattered_clouds from "../../../public/images/scattered_clouds.jpg";
import snow from "../../../public/images/snow.jpg";
import thunderstorm from "../../../public/images/thunderstorm.jpg";

const ShowWeatherInfo = ({ data }) => {
  let now = new Date();
  let date = now.toLocaleDateString("fa-IR");
  let hour = now.getHours();
  let minute = now.getMinutes();
  hour = hour < 10 ? "0" + hour : hour;
  minute = minute < 10 ? "0" + minute : minute;

  let time = hour + ":" + minute;

  // clear sky
  // few clouds
  // scattered clouds
  // broken clouds
  // shower rain
  // rain
  // thunderstorm
  // snow
  // mist

  useEffect(() => {
    let body = document.body;
    switch (data.weather[0].description) {
      case "clear sky":
        body.style.backgroundImage = `url(${clear})`;
        break;
      case "few clouds":
      case "broken clouds":
        body.style.backgroundImage = `url(${few_clouds})`;
        break;
      case "scattered clouds":
        body.style.backgroundImage = `url(${scattered_clouds})`;
        break;
      case "shower rain":
      case "rain":
        body.style.backgroundImage = `url(${rainy})`;
        break;
      case "thunderstorm":
        body.style.backgroundImage = `url(${thunderstorm})`;
        break;
      case "snow":
        body.style.backgroundImage = `url(${snow})`;
        break;
      case "haze":
      case "mist":
        body.style.backgroundImage = `url(${mist})`;
        break;

      default:
        body.style.backgroundImage = "";
        break;
    }
  }, [data]);

  return (
    <div className="weatherInfo">
      <div className="location">
        <span id="location">
          {data.name}, {data.sys.country}
        </span>
      </div>
      <div className="date">
        <span id="date" className="english-font">
          {time} - {date}
        </span>
      </div>
      <div className="temperature">
        <span id="temperature">{Math.round(data.main.temp - 273.15)}°C</span>
      </div>
      <div className="condition">
        <span id="condition">{data.weather[0].main}</span>{" "}
      </div>
    </div>
  );
};

export default ShowWeatherInfo;
