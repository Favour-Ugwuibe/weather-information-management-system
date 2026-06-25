from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import requests
import os
from weather_intelligence import get_weather_intelligence

load_dotenv(dotenv_path=".env")

app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("OPENWEATHER_API_KEY")

@app.route("/")
def home():
    return {
        "message": "Umuahia Weather API Running"
    }

@app.route("/api/weather")
def weather():

    locations = {
        "Umuahia North": {"lat": 5.535, "lon": 7.489},
        "Umuahia South": {"lat": 5.500, "lon": 7.510},
        "Ikwuano": {"lat": 5.420, "lon": 7.570}
    }

    result = {}

    for name, coords in locations.items():

        url = (
            f"https://api.openweathermap.org/data/2.5/weather"
            f"?lat={coords['lat']}&lon={coords['lon']}"
            f"&appid={API_KEY}&units=metric"
        )

        response = requests.get(url)
        data = response.json()

        weather_data = {
            "location": name,
            "temperature": data["main"]["temp"],
            "feels_like": data["main"]["feels_like"],
            "humidity": data["main"]["humidity"],
            "pressure": data["main"]["pressure"],
            "visibility": data["visibility"] / 1000,
            "wind_speed": data["wind"]["speed"],
            "description": data["weather"][0]["description"],
            "icon": data["weather"][0]["icon"]
        }

        weather_data.update(get_weather_intelligence(weather_data))

        result[name] = weather_data

    return jsonify(result)

if __name__ == "__main__":
    print("Current Directory:", os.getcwd())
    print("API KEY:", API_KEY)
    app.run(host="0.0.0.0", port=5000, debug=True)