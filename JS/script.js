const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const card = document.querySelector(".card");

const apiKey = "8193a4e9a55d82e15d4167f41ac7e6bd";

searchBtn.addEventListener('click', async() => {
const city = cityInput.value.trim();
if (!city) return;

const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
);

  const data = await response.json();

  if (!response.ok) {
    alert ("Город не найден");
    return;
  }

      document.getElementById("cityName").textContent = data.name;
    document.getElementById("temperature").textContent = `🌡 ${data.main.temp.toFixed(1)}°C`;
    document.getElementById("humidity").textContent = `💧 ${data.main.humidity}%`;
    document.getElementById("description").textContent = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  
    card.classList.add("active");
  
})

