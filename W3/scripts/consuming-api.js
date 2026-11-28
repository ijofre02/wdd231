// SELECT HTML ELEMENTS IN THE DOCUMENT
const currentTemp = document.querySelector('#current-temp');
const weatherIcon = document.querySelector('#weather-icon');
const captionDesc = document.querySelector('figcaption');


// CREATE REQUIERD VARIABLES FOR THE URL
const myKey = "fbea97d429da0877f127b2d4a8565c6b";
const myLat = "49.75";
const myLong = "6.64";

//CONTRUCT A FULL PATH USING TEMPLATES LITERALS (adding $)
const url = `//api.openweathermap.org/data/2.5/weather?lat=${myLat}&lon=${myLong}&appid=${myKey}&units=imperial`;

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
  console.log('hello')
  captionDesc.innerHTML = data.weather[0].description
  currentTemp.innerHTML = `${data.main.temp}&deg;F`
  const iconsrc = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
  weatherIcon.setAttribute('SRC', iconsrc)
  weatherIcon.setAttribute('alt', data.weather[0].description)
}

// START THE PROCCESS
apiFetch();
