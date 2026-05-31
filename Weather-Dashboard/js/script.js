const API_KEY = "1afefd85a9f42ac744d41d2c9230a747";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");

const weatherCard = document.getElementById("weatherCard");
const error = document.getElementById("error");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        error.textContent = "Please enter a city name";
        weatherCard.style.display = "none";
        return;
    }

    error.textContent = "";

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    try {

        searchBtn.disabled = true;
        searchBtn.textContent = "Loading...";

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok || data.cod !== 200) {
            throw new Error(data.message || "Failed to fetch weather data");
        }

        cityName.textContent =
            `${data.name}, ${data.sys.country}`;

        temp.textContent =
            data.main.temp;

        humidity.textContent =
            data.main.humidity;

        wind.textContent =
            data.wind.speed;

        condition.textContent =
            data.weather[0].description;

        weatherCard.style.display = "block";

        console.log("Weather Data:", data);

    } catch (err) {

        weatherCard.style.display = "none";

        error.textContent =
            "Error: " + err.message;

        console.error("Weather Error:", err);

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
}