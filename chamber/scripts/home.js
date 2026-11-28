// SELECT HTML ELEMENTS IN THE DOCUMENT
const currentTemp = document.querySelector('#current-temp');
const weatherIcon = document.querySelector('#weather-icon');
const captionDesc = document.querySelector('.current-weather figcaption');

// CREATE REQUIERD VARIABLES FOR THE URL
const myKey = "fbea97d429da0877f127b2d4a8565c6b";
const myLat = "-33.30";
const myLong = "-66.34";

//API URL (CONTRUCT A FULL PATH USING TEMPLATES LITERALS (adding $))
const url = `//api.openweathermap.org/data/2.5/weather?lat=${myLat}&lon=${myLong}&appid=${myKey}&units=metric`;
const forecastUrl = `//api.openweathermap.org/data/2.5/forecast?lat=${myLat}&lon=${myLong}&appid=${myKey}&units=metric`;

/* ================= CURRENT WEATHER ================ */
//TRY TO GRAB THE CURRENT WATHER DATA
async function apiFetch() {
  try {
    const response = await fetch(url);
    if (response.ok) {
      const data = await response.json();
      console.log(data); // testing only
      displayResults(data); // uncomment when ready
    } else {
      throw new Error(await response.text());
    }
  } catch (error) {
    console.error(error);
  }
}

// DISPLAY THE JSON DATA ONTO MY WEB PAGE
function displayResults(data) {

  /* The Teacher use innerHTML but meaby textContent is better here */
  captionDesc.textContent = data.weather[0].description
  currentTemp.innerHTML = `${Math.round(data.main.temp)}&deg;C`
  const iconSrc = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
  weatherIcon.src = iconSrc;
  /* weatherIcon.setAttribute('alt', data.weather[0].description) Theacher use*/
  weatherIcon.alt = data.weather[0].description;
}

/* ================= THREE-DAY FORECAST ============= */
//ahora vamos a usar la otra funcion que nos pasaron en los apuntes

//THREE DAY CONSTS
const oneTemp = document.querySelector('#one-temp');
const dayOneIcon = document.querySelector('#one-icon');
const dayOneCaption = document.querySelector('#day-one figcaption');
const dayOneDate = document.querySelector('#one-date');

const twoTemp = document.querySelector('#two-temp');
const dayTwoIcon = document.querySelector('#two-icon');
const dayTwoCaption = document.querySelector('#day-two figcaption');
const dayTwoDate = document.querySelector('#two-date');

const threeTemp = document.querySelector('#three-temp');
const dayThreeIcon = document.querySelector('#three-icon');
const dayThreeCaption = document.querySelector('#day-three figcaption');
const dayThreeDate = document.querySelector('#three-date');

const dateOptions = { weekday: 'long', month: 'short', day: 'numeric' };

async function getForecast() {
  try {
    const response = await fetch(forecastUrl);

    if (!response.ok) {
      throw new Error(`Forecast request failed: ${response.status}`);
    }
    const data = await response.json();
    
    console.log(data);
    displayForecast(data);

  } catch (error) {
    console.error("Forecast error:", error);
    oneTemp.textContent = "Forecast unavailable";
  }
  
}

// DISPLAY THREE-DAY JASON DATA ONTO MY WEB PAGE
function displayForecast(data) {
  const dayOne = data.list[5];
  const dayTwo = data.list[13];
  const dayThree = data.list[21];

  // FIRSTH DAY
  oneTemp.innerHTML = `${Math.round(dayOne.main.temp)}°C`
  dayOneIcon.src = `https://openweathermap.org/img/wn/${dayOne.weather[0].icon}@2x.png`
  dayOneIcon.alt = dayOne.weather[0].description;
  dayOneCaption.textContent = dayOne.weather[0].description;
  dayOneDate.textContent = new Date(dayOne.dt * 1000).toLocaleDateString('en-US', dateOptions);
  
  // SECOND DAY
  twoTemp.innerHTML = `${Math.round(dayTwo.main.temp)}°C`
  dayTwoIcon.src = `https://openweathermap.org/img/wn/${dayTwo.weather[0].icon}@2x.png`
  dayTwoIcon.alt = dayTwo.weather[0].description;
  dayTwoCaption.textContent = dayTwo.weather[0].description;
  dayTwoDate.textContent = new Date(dayTwo.dt * 1000).toLocaleDateString('en-US', dateOptions);

  // THIRD DAY
  threeTemp.innerHTML = `${Math.round(dayThree.main.temp)}°C`
  dayThreeIcon.src = `https://openweathermap.org/img/wn/${dayThree.weather[0].icon}@2x.png`
  dayThreeIcon.alt = dayThree.weather[0].description;
  dayThreeCaption.textContent = dayThree.weather[0].description;
  dayThreeDate.textContent = new Date(dayThree.dt * 1000).toLocaleDateString('en-US', dateOptions);
}

import { getMembers } from "./member-spotlights.js";

// START THE PROCCESS
apiFetch();
getForecast();

getMembers();