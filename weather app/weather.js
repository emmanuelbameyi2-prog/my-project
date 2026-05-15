const apiKey = "3a4c75fdad1c5a49f6d6a7af4fd1e59a"; // Replace with your actual key
const apiUrl = "https://openweathermap.org";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (!response.ok) {
            alert("City not found!");
            return;
        }

        const data = await response.json();
        
        // Update the UI with fetched data
        document.getElementById("city").innerHTML = data.name;
        document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerHTML = data.weather[0].description;
        document.getElementById("humidity").innerHTML = "Humidity: " + data.main.humidity + "%";
        
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});
