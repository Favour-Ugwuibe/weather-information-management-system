async function getWeather() {

    const selectedLGA = document.getElementById("lgaSelect").value;
    const button = document.getElementById("searchBtn");
    const dashboard = document.getElementById("weather-dashboard");

    button.disabled = true;
    button.textContent = "Loading...";

    dashboard.innerHTML = `
        <div class="weather-card loading">
            <h2>Loading Weather Information...</h2>
        </div>
    `;

    try {

        const response = await fetch("http://107.22.40.95:5000/api/weather");

        if (!response.ok) {
            throw new Error("Unable to load weather data.");
        }

        const data = await response.json();

        const weather = data[selectedLGA];

        dashboard.innerHTML = `
        
        <div class="weather-card">

            <p class="last-updated">
                Updated:
                ${new Date().toLocaleString()}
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

            <div class="risk-box">
                <h3>Weather Risk</h3>
                <p>${weather.risk}</p>
            </div>

            <div class="details">

                <p><strong>Feels Like:</strong> ${weather.feels_like.toFixed(1)}°C</p>

                <p><strong>Humidity:</strong> ${weather.humidity}%</p>

                <p><strong>Pressure:</strong> ${weather.pressure} hPa</p>

                <p><strong>Wind Speed:</strong> ${weather.wind_speed} m/s</p>

                <p><strong>Visibility:</strong> ${weather.visibility} km</p>

            </div>

            <hr>

            <h2>📢 Today's Advisory</h2>

            <div class="advisory-grid">

                <div class="info-card">
                    <h3>🌾 Farmers</h3>
                    <p>${weather.advisory.farmers}</p>
                </div>

                <div class="info-card">
                    <h3>🚗 Motorists</h3>
                    <p>${weather.advisory.motorists}</p>
                </div>

                <div class="info-card">
                    <h3>🏫 Students</h3>
                    <p>${weather.advisory.students}</p>
                </div>

                <div class="info-card">
                    <h3>🛒 Traders</h3>
                    <p>${weather.advisory.traders}</p>
                </div>

                <div class="info-card">
                    <h3>👨‍👩‍👧 General Public</h3>
                    <p>${weather.advisory.general}</p>
                </div>

            </div>

            <hr>
                        <h2>✅ Decision Centre</h2>

            <div class="decision-grid">

                <div class="info-card">
                    <h3>☂ Carry Umbrella?</h3>
                    <p>${weather.decisions.umbrella}</p>
                </div>

                <div class="info-card">
                    <h3>🧺 Laundry</h3>
                    <p>${weather.decisions.laundry}</p>
                </div>

                <div class="info-card">
                    <h3>🚗 Travel</h3>
                    <p>${weather.decisions.travel}</p>
                </div>

                <div class="info-card">
                    <h3>🌾 Farming</h3>
                    <p>${weather.decisions.farming}</p>
                </div>

                <div class="info-card">
                    <h3>🏞 Outdoor Activities</h3>
                    <p>${weather.decisions.outdoor}</p>
                </div>

            </div>

            <hr>

            <h2>📖 Weather Explained</h2>

            <div class="info-card">
                <h3>🌡 Temperature</h3>
                <p>${weather.explanations.temperature}</p>
            </div>

            <div class="info-card">
                <h3>🥵 Feels Like</h3>
                <p>${weather.explanations.feels_like}</p>
            </div>

            <div class="info-card">
                <h3>💧 Humidity</h3>
                <p>${weather.explanations.humidity}</p>
            </div>

            <div class="info-card">
                <h3>🌬 Wind</h3>
                <p>${weather.explanations.wind}</p>
            </div>

            <div class="info-card">
                <h3>📈 Pressure</h3>
                <p>${weather.explanations.pressure}</p>
            </div>

            <div class="info-card">
                <h3>👀 Visibility</h3>
                <p>${weather.explanations.visibility}</p>
            </div>

            <hr>

            <h2>❤️ Health Recommendation</h2>

            <div class="info-card">
                <p>${weather.health_tip}</p>
            </div>

            <h2>👕 Clothing Recommendation</h2>

            <div class="info-card">
                <p>${weather.clothing}</p>
            </div>

            <hr>
                        <h2>🏘 Community Impact</h2>

            <div class="info-card">
                <p><strong>🌾 Agriculture:</strong> ${weather.community["Agriculture"]}</p>
                <p><strong>🚗 Road Transport:</strong> ${weather.community["Road Transport"]}</p>
                <p><strong>🛒 Markets:</strong> ${weather.community["Markets"]}</p>
                <p><strong>🏫 Schools:</strong> ${weather.community["Schools"]}</p>
                <p><strong>🎉 Outdoor Events:</strong> ${weather.community["Outdoor Events"]}</p>
            </div>

            <hr>

            <h2>💡 Today's Weather Insight</h2>

            <div class="info-card">
                <p>${weather.insight}</p>
            </div>

            <h2>📚 Did You Know?</h2>

            <div class="info-card">
                <p>${weather.fact}</p>
            </div>

        </div>
        `;

    } catch (error) {

        dashboard.innerHTML = `
            <div class="weather-card">

                <h2>Unable to Load Weather Information</h2>

                <p>
                    Please ensure the Flask backend is running
                    and your internet connection is available.
                </p>

            </div>
        `;

        console.error(error);

    } finally {

        button.disabled = false;
        button.textContent = "Check Weather";

    }

}

getWeather();

setInterval(getWeather, 300000);