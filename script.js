const API_KEY = "8decb7661bd5ebf9537e803516bd6fae";
const input     = document.getElementById("cityInput");
const button    = document.getElementById("searchBtn");
const resultBox = document.getElementById("result");

async function getWeather(city) {

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  try {
    
    resultBox.innerHTML = `<p class="hint">Loading...</p>`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    const cityName    = data.name;
    const temperature = Math.round(data.main.temp);          
    const description = data.weather[0].description;        

    resultBox.innerHTML = `
      <p class="city">${cityName}</p>
      <p class="temp">${temperature}°C</p>
      <p class="desc">${description}</p>
    `;
  } catch (error) {
    resultBox.innerHTML = `<p class="error">City not found, please try again</p>`;
  }
}

button.addEventListener("click", () => {
  const city = input.value.trim();
  if (city === "") {
    resultBox.innerHTML = `<p class="error">Please type a city name.</p>`;
    return;
  }
  getWeather(city);
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") button.click();
});