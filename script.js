async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (!city) {
        alert("enter the city name");
        return;
    }

    const apiKey = "YOUR_API_KEY";
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data); // debug

        document.getElementById("cityName").innerText = data.location.name + ", " + data.location.country;
        document.getElementById("temperature").innerText = "Temperature: " + data.current.temp_c + "°C";
        document.getElementById("condition").innerText = "Condition: " + data.current.condition.text;

    } catch (error) {
        alert("Error fetching weather data");
        console.error(error);
    }
}