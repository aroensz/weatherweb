const url = "https://api.open-meteo.com/v1/forecast?latitude=47.95618822173207&longitude=21.716600704810283&daily=sunrise,sunset,temperature_2m_max&timezone=Europe%2FBerlin&forecast_days=1"
const date = document.getElementById("date")
const sunrise = document.getElementById("sunrise")
const sunset = document.getElementById("sunset")
const temp = document.getElementById("temp")


fetch(url)
    .then(response => response.json())
    .then(json =>{
        console.log(json)
        date.innerHTML = json.daily.time
        sunrise.innerHTML= json.daily.sunrise[0].split("T")[1]
        sunset.innerHTML=json.daily.sunset[0].split("T")[1]
        temp.innerHTML=json.daily.temperature_2m_max + "C"})
