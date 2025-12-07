// ff46608345df07400a58a7b66949bcb5
const apiKey = 'ff46608345df07400a58a7b66949bcb5'; // Replace this!
// const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
let search_btn = document.getElementById('search-btn')
async function ShowData(finalzed_data) {
    if (Number(finalzed_data.cod) == 200) {
        let head = document.getElementById('head')
        let temperature = document.getElementById('temperature')
        let windspeed = document.getElementById('windspeed')
        let humidity = document.getElementById('humidity')

        head.innerText = `Weather Of ${finalzed_data.name}`
        temperature.innerText = `Temperature :-   ${finalzed_data.main.temp}°C`
        windspeed.innerText = `WindSpeed :-   ${finalzed_data.wind.speed}m/s`
        humidity.innerText = `Humidity :-   ${finalzed_data.main.humidity}%`
        let timezoneOffsetSeconds = finalzed_data.timezone;
        let utcTime = new Date(finalzed_data.dt * 1000);

        let localTime = new Date(utcTime.getTime() + timezoneOffsetSeconds * 1000);

        let date = document.getElementById('date-time');
        date.innerText = localTime.toUTCString();
    } else if (Number(finalzed_data.cod) == 404) {
        let cont = document.getElementById('show-data')
        cont.innerHTML = `<div clas="bn-regular" style="font-size:40px;color: darkred;">WRONG INPUT OR COUNTRY DOES'NT EXISTS!!</div>`
    }
}

async function GetWeather() {
    let cont = document.getElementById('show-data')
    cont.innerHTML = `
    <div class="head bn-regular" id="head">Weather Of</div>
    <div id="date-time" class="datetime">Date Here</div>
        <div class="data-row-set" id="data-row-set">
            <div class="row-data bn-regular" id="temperature">Temperature :-</div>
            <div class="row-data bn-regular" id="windspeed">WindSpeed :-</div>
            <div class="row-data bn-regular" id="humidity">Humidity :-</div>
        </div>`
    let input_value = document.getElementById('city-input').value.trim().toLowerCase()
    if (input_value == '') {
        alert('Enter Some Value')
    } else {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${input_value}&appid=${apiKey}&units=metric`;
            let data = await fetch(url)
            let finalzed_data = await data.json()
            console.log(finalzed_data);
            ShowData(finalzed_data)
        } catch (error) {
            console.log(error.type);
            console.log(error.message);
        }
    }
}

search_btn.addEventListener('click', GetWeather)
