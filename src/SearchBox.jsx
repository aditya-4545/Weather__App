import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({updateInfo}) {
   const [city,setCity] =useState("");
   const [error, setError] =useState(false);
   const API_URL = "https://api.openweathermap.org/data/2.5/weather";
   const API_KEY = "bc104afa4abbd273715ceac2ef794c82";

   let getWeatherInfo = async () =>{
    try{
      let response =await fetch (`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();
      
      let result={
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;

    }catch (err){
      throw err;
      

    }
    
   
   };


    function handleChange(evt){
        setCity(evt.target.value);

    }

        let handleSubmit = async(evt)=>{
          try{
            evt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo =await getWeatherInfo();
        updateInfo(newInfo);

          }catch(err){
            setError(true);

          }
        
    }

  return (
    <div className='searchbox'>
        <form onSubmit={handleSubmit}>
        <TextField id="outlined-basic" label="city name" variant="outlined" required value={city} onChange={handleChange}/>
        <br /><br />
        <Button variant="contained" type='submit'>
        Search
      </Button>
      {error && <p style={{color: "red"}}>No such place exists!</p>}
        </form>
    </div>
  )
}
