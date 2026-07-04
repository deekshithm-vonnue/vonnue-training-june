const TTL = 6000;

//renderData

function renderData(temperature, windspeed, weathercode) {
  const temp = document.getElementById("temperature");
  const wind = document.getElementById("windspeed");
  const code = document.getElementById("weathercode");
  console.log(code);
  temp.classList.remove("fetching");
  wind.classList.remove("fetching");
  code.classList.remove("fetching");
  temp.textContent = temperature;
  wind.textContent = windspeed;
  code.textContent = weathercode;
}

// Test by mentor

// function multiple(nums = [],value) {
//   const multiple = nums.map((x) => x * value);
//   return multiple
// }
// console.log(multiple([1, 2, 3],3));

// liveUpdates

async function liveWeatherUpdates(latitude = 52.52, longitude = 13.41) {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m`,
    );
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    console.log(result);
    saveSession(
      result.current.temperature_2m,
      result.current.wind_speed_10m,
      result.current.weather_code,
    );
    renderData(
      result.current.temperature_2m,
      result.current.wind_speed_10m,
      result.current.weather_code,
    );
  } catch (error) {
    renderData(
      "Failed to fetch temperature",
      "Failed to fetch wind speed",
      "Failed to fetch speed",
    );
  }
}

//session storage

function saveSession(temperature, windspeed, weathercode) {
  sessionStorage.setItem("temperature", temperature);
  sessionStorage.setItem("windspeed", windspeed);
  sessionStorage.setItem("weathercode", weathercode);
  sessionStorage.setItem("expiryTime", Date.now() + TTL);
}

// session Timeout
function sessionTimeout() {
  let expiryTime = sessionStorage.getItem("expiryTime");
  const inputValue = document.getElementById("input-box").value.trim();
  if (!inputValue) {
    if (Date.now() < expiryTime) {
      let temp = sessionStorage.getItem("temperature");
      let speed = sessionStorage.getItem("windspeed");
      let code = sessionStorage.getItem("weathercode");
      renderData(temp, speed, code);
    } else liveWeatherUpdates();
  }
  else
    searchCity(inputValue);
}

async function searchCity(inputValue) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${inputValue}&count=1&language=en&format=json`,
  );
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }
  const result = await response.json();
  liveWeatherUpdates(result.results[0].latitude, result.results[0].longitude);
}
