import { useState } from "react";
import "./App.css";
import InputForm from "./components/Form/InputForm";
import ShowWeatherInfo from "./components/Info/ShowWeatherInfo";

function App() {
  const [cityName, setCityName] = useState("");
  const [weatherData, setWeatherData] = useState([]);
  const [submitStatus, setSubmitStatus] = useState(false);
  console.log(weatherData);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const formSubmitHandler = (e) => {
    e.preventDefault();

    if (cityName.length > 0) {
      setSubmitStatus(true);
      fetchData();
    } else alert("نام شهر یا کشور موردنظر را وارد کنید!");

    setTimeout(() => {
      setSubmitStatus(false);
    }, 5000);
  };

  const fetchData = async () => {
    setWeatherData([]);
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`
    );
    const data = await res.json();
    setWeatherData(data);
    // console.log(weatherData);
    return data;
  };

  return (
    <div className="container">
      <InputForm
        setCityName={setCityName}
        formSubmitHandler={formSubmitHandler}
        submitStatus={submitStatus}
      />

      {weatherData.cod === 200 && <ShowWeatherInfo data={weatherData} />}
    </div>
  );
}

export default App;
