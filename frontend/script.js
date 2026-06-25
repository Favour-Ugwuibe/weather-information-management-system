async function getWeather() {

    const selectedLGA =
        document.getElementById("lgaSelect").value;

    const button =
        document.getElementById("searchBtn");

    button.textContent = "Loading...";
    button.disabled = true;
    
    document.getElementById("weather-dashboard").innerHTML = `
    <div class="weather-card">
        <h2>Loading Weather Data...</h2>
    </div>
`;

    try {

        const response =
            await fetch("http://107.22.40.95:5000/api/weather");

        const data = await response.json();

        const weather = data[selectedLGA];

        const dashboard =
            document.getElementById("weather-dashboard");

        dashboard.innerHTML = `
            <div class="weather-card">

                <p class="last-updated">
    Updated: ${new Date().toLocaleString()}
</p>

                <h2>${weather.location}</h2>

                <img
                    src="https://openweathermap.org/img/wn/${weather.icon}@2x.png"
                    alt="Weather Icon"
                >

                <h1>${weather.temperature.toFixed(1)}°C</h1>

                <p class="description">
                    ${weather.description.replace(/\b\w/g, c => c.toUpperCase())}
                </p>

                <div class="details">

                    <p>
                        <strong>Feels Like:</strong>
                        ${weather.feels_like}°C
                    </p>

                    <p>
                        <strong>Humidity:</strong>
                        ${weather.humidity}%
                    </p>

                    <p>
                        <strong>Pressure:</strong>
                        ${weather.pressure} hPa
                    </p>

                    <p>
                        <strong>Wind Speed:</strong>
                        ${weather.wind_speed} m/s
                    </p>

                    <p>
                        <strong>Visibility:</strong>
                        ${weather.visibility} km
                    </p>

                </div>

            </div>
        `;

    } catch (error) {

        document.getElementById("weather-dashboard").innerHTML = `
            <div class="weather-card">
                <h2>Error Loading Weather Data</h2>
                <p>Please check if your Flask server is running.</p>
            </div>
        `;

        console.error(error);

    } finally {

        button.textContent = "Search";
        button.disabled = false;
    }
}

getWeather();

setInterval(getWeather, 300000);