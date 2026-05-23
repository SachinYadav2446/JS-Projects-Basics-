const cityName = document.querySelector(".city");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const temp = document.querySelector(".temp");
const weatherIcon=document.querySelector(".weather-icon")

const apiKey = "3a7e9120b24a6eca2b8dd297f4219962";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('.search button');

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    const data = await response.json();

    console.log(data);

    cityName.innerHTML = data.name;
    humidity.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + " km/h";
    temp.innerHTML = Math.round(data.main.temp) + "°C";

    if(data.weather[0].main=="Clouds"){
    weatherIcon.src='clouds.png'
}else if(data.weather[0].main=="Clear"){
    weatherIcon.src='clear.png'
}else if(data.weather[0].main=="Rain"){
    weatherIcon.src='Rain.png'
}else if(data.weather[0].main=="Drizzle"){
    weatherIcon.src='drizzle.png'
}else if(data.weather[0].main=="Mist"){
    weatherIcon.src='mist.png'
}

document.querySelector('.weather').style.display='block'
}




searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});
