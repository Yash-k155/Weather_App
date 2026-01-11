import SearchBox from "./SearchBox"
import InfoBox from "./infoBox"
import './App.css'
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo , setWeatherInfo] = useState ({
        city: "Your City",
        feels_like: "__",
        humidity: "__",
        temp: "__",
        temp_max: "__",
        temp_min: "__",
        weather: "__",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    
    return(
    <div style={{textAlign: "center"}}>
      <h2>Weather App</h2>
      <SearchBox updateInfo={updateInfo}/>
       <InfoBox info={weatherInfo}/>
   </div>
        );
}