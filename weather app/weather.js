const apiKey = "3a4c75fdad1c5a49f6d6a7af4fd1e59a";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

async function checkWeather(city) {

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    try {

        const response = await fetch(
            `${apiUrl}?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        console.log(data);

        if (data.cod != 200) {
            alert(data.message);
            return;
        }

        document.getElementById("city").innerHTML = data.name;
        document.getElementById("temp").innerHTML =
            Math.round(data.main.temp) + "°C";

        document.getElementById("description").innerHTML =
            data.weather[0].description;

        document.getElementById("humidity").innerHTML =
            "Humidity: " + data.main.humidity + "%";

    } catch (error) {
        console.error(error);
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});