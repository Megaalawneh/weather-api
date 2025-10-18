🌤️ Weather App

A modern React + Material UI weather application that displays real-time weather information for selected cities using the OpenWeatherMap API.
Supports both Arabic and English languages and automatically adjusts time formatting using Moment.js localization.

🚀 Features

🌍 Multi-language support (Arabic 🇸🇦 / English 🇬🇧)

⏰ Live time display using moment.js

🌡️ Real-time weather data (temperature, highs, lows, description, and icon)

🧭 City selector for Irbid, Amman, and Zarqa

💅 Modern UI built with Material UI (MUI)

🔄 Dynamic theme & typography

📱 Fully responsive design

🧠 Technologies Used
Category	Technology
Frontend	React.js (Hooks, useState, useEffect)
UI Framework	Material UI (MUI)
Styling	CSS + MUI styling
HTTP Client	Axios
Localization	react-i18next
Date & Time	Moment.js
API	OpenWeatherMap
⚙️ Setup Instructions
1. Clone the Repository
git clone https://github.com/your-username/weather-app.git
cd weather-app

2. Install Dependencies
npm install

3. Add Your OpenWeatherMap API Key

Replace the API key in the URL inside your code:

appid=YOUR_API_KEY_HERE


You can get your free API key from OpenWeatherMap
.

4. Run the App
npm start


The app will start at http://localhost:3000
.

🌆 Cities Supported

Irbid

Amman

Zarqa

(You can easily add more cities by updating the coordinates in the code.)

🌐 Localization

Arabic and English support via react-i18next

Time and date automatically formatted based on the selected language using moment.locale()

📁 Folder Structure
src/
 ├── App.js
 ├── App.css
 ├── i18n.js           # Translation configuration
 ├── assets/           # Icons or extra media
 └── components/       # (Optional future components)

🧩 Example Screenshot

(Add one once your app UI is ready — use something like ![App Screenshot](screenshot.png))

💡 Future Improvements

Add 5-day forecast view

Auto-detect location using Geolocation API

Add dark/light mode toggle

Show humidity, wind speed, and pressure

🧑‍💻 Author

Motasm Alawneh
Frontend Developer | React Enthusiast