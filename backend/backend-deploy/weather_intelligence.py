import random


def get_weather_intelligence(weather):
    temperature = weather["temperature"]
    feels_like = weather["feels_like"]
    humidity = weather["humidity"]
    pressure = weather["pressure"]
    visibility = weather["visibility"]
    wind = weather["wind_speed"]
    description = weather["description"].lower()

    # =========================
    # WEATHER RISK
    # =========================
    risk = "🟢 Low"

    if (
        "thunderstorm" in description
        or visibility < 2
        or wind > 10
    ):
        risk = "🔴 High"

    elif (
        "rain" in description
        or visibility < 5
        or wind > 5
        or humidity > 85
    ):
        risk = "🟡 Moderate"

    # =========================
    # DECISION CARDS
    # =========================

    umbrella = "✅ Yes" if (
        "rain" in description
        or "storm" in description
        or humidity > 85
    ) else "❌ No"

    laundry = "❌ Not Recommended" if (
        "rain" in description
        or humidity > 80
    ) else "✅ Recommended"

    farming = "✅ Suitable" if (
        temperature < 33
        and humidity > 40
    ) else "⚠ Use Caution"

    travel = "⚠ Drive Carefully" if (
        visibility < 5
        or "rain" in description
    ) else "✅ Safe"

    outdoor = "❌ Not Ideal" if (
        "rain" in description
    ) else "✅ Suitable"

    # =========================
    # ADVISORIES
    # =========================

    farmers = (
        "Rain is expected. Harvest mature crops early and avoid fertilizer application."
        if "rain" in description
        else "Weather conditions are favourable for farming activities."
    )

    motorists = (
        "Visibility may reduce. Drive carefully and use headlights if necessary."
        if visibility < 5 or "rain" in description
        else "Road conditions are generally favourable."
    )

    students = (
        "Carry an umbrella and avoid prolonged outdoor activities."
        if "rain" in description
        else "Good weather for school activities."
    )

    general = (
        "Carry an umbrella before leaving home."
        if "rain" in description
        else "Weather is generally favourable today."
    )

    traders = (
        "Outdoor trading may be interrupted by rainfall."
        if "rain" in description
        else "Suitable weather for market activities."
    )

    # =========================
    # WEATHER EXPLANATIONS
    # =========================

    explanations = {
        "temperature":
            f"The air temperature is {temperature:.1f}°C. This indicates how hot or cool the weather is.",

        "feels_like":
            f"It feels like {feels_like:.1f}°C because humidity and wind affect how your body experiences the weather.",

        "humidity":
            f"Humidity is {humidity}%. High humidity makes the weather feel hotter and clothes dry more slowly.",

        "pressure":
            f"Atmospheric pressure is {pressure} hPa. Lower pressure often means rain may develop.",

        "wind":
            f"Wind speed is {wind} m/s. Stronger winds can affect travel and outdoor activities.",

        "visibility":
            f"Visibility is {visibility} km. Lower visibility means drivers should be more careful."
    }

    # =========================
    # HEALTH TIP
    # =========================

    if temperature > 32:
        health = "Drink plenty of water and avoid prolonged exposure to the afternoon sun."

    elif "rain" in description:
        health = "Carry an umbrella and keep children warm after rainfall."

    else:
        health = "Weather conditions are generally comfortable today."

    # =========================
    # CLOTHING
    # =========================

    if "rain" in description:
        clothing = "Wear light clothing and carry an umbrella."

    elif temperature > 32:
        clothing = "Wear light cotton clothing and stay hydrated."

    else:
        clothing = "Comfortable casual clothing is suitable today."

    # =========================
    # COMMUNITY IMPACT
    # =========================

    community = {
        "Agriculture": farming,
        "Road Transport": travel,
        "Markets": "🟢 Normal",
        "Schools": "🟢 Normal",
        "Outdoor Events": outdoor
    }

    # =========================
    # WEATHER INSIGHT
    # =========================

    insight = (
        f"Today's weather is {description}. "
        f"The temperature is {temperature:.1f}°C but it feels like {feels_like:.1f}°C. "
        "Residents should follow the advisory recommendations for safer daily activities."
    )

    # =========================
    # WEATHER FACTS
    # =========================

    facts = [
        "Humidity measures the amount of water vapour in the air—not rainfall.",
        "Low atmospheric pressure often comes before rainfall.",
        "Wind helps cool the body by increasing evaporation.",
        "Cloudy weather does not always mean it will rain.",
        "High humidity can make temperatures feel hotter than they actually are."
    ]

    return {
        "risk": risk,
        "decisions": {
            "umbrella": umbrella,
            "laundry": laundry,
            "travel": travel,
            "farming": farming,
            "outdoor": outdoor
        },
        "advisory": {
            "farmers": farmers,
            "motorists": motorists,
            "students": students,
            "general": general,
            "traders": traders
        },
        "explanations": explanations,
        "health_tip": health,
        "clothing": clothing,
        "community": community,
        "insight": insight,
        "fact": random.choice(facts)
    }