const apiKey = "YOUR_API_KEY";
const cityName = "London";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

axios.get(url)

.then(function(response){

const city = response.data.name;
const temp = response.data.main.temp;
const desc = response.data.weather[0].description;
const icon = response.data.weather[0].icon;

document.getElementById("city").innerText = city;
document.getElementById("temp").innerText = `Temperature: ${temp}°C`;
document.getElementById("desc").innerText = desc;

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

})

.catch(function(error){
console.log("Error fetching weather:", error);
});