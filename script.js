const API_KEY = "a2eaf4054a8061061173644e34c05161";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const feelsLike = document.getElementById("feelsLike");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const weatherIcon = document.getElementById("weatherIcon");
const loader = document.getElementById("loader");

async function getWeather(city){

loader.style.display="flex";

try{

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
);

const data = await response.json();

if(data.cod != 200){
alert("City not found");
loader.style.display="none";
return;
}

displayWeather(data);

}
catch(err){
alert("Something went wrong");
console.log(err);
}

loader.style.display="none";

}

function displayWeather(data){

cityName.innerText = data.name;

temperature.innerText = Math.round(data.main.temp)+"°C";

weatherDescription.innerText = data.weather[0].description;

humidity.innerText = data.main.humidity+"%";

wind.innerText = data.wind.speed+" km/h";

pressure.innerText = data.main.pressure+" hPa";

visibility.innerText = (data.visibility/1000)+" km";

feelsLike.innerText = Math.round(data.main.feels_like)+"°C";

weatherIcon.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

sunrise.innerText =
new Date(data.sys.sunrise*1000).toLocaleTimeString();

sunset.innerText =
new Date(data.sys.sunset*1000).toLocaleTimeString();

}
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();

        if (city !== "") {
            getWeather(city);
        }
    }
});

// Default city
getWeather("Lucknow");
/* ============================
   Current Location
============================ */

locationBtn.addEventListener("click", () => {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(async (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            loader.style.display = "flex";

            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
            );

            const data = await response.json();

            displayWeather(data);

            loader.style.display = "none";

        }, () => {

            alert("Unable to access your location.");

        });

    } else {

        alert("Geolocation is not supported.");

    }

});


/* ============================
   Dark Mode
============================ */

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");
    themeToggle.checked = true;

}

themeToggle.addEventListener("change", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

});


/* ============================
   Favourite Cities
============================ */

const favoriteList = document.getElementById("favoriteList");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function renderFavorites() {

    favoriteList.innerHTML = "";

    favorites.forEach(city => {

        const li = document.createElement("li");

        li.innerText = city;

        li.onclick = () => {

            getWeather(city);

        };

        favoriteList.appendChild(li);

    });

}

renderFavorites();

searchBtn.addEventListener("dblclick", () => {

    const city = cityInput.value.trim();

    if (city === "") return;

    if (!favorites.includes(city)) {

        favorites.push(city);

        localStorage.setItem("favorites", JSON.stringify(favorites));

        renderFavorites();

        alert(city + " added to favourites.");

    }

});