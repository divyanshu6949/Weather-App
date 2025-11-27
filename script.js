document.getElementById('getWeather').onclick = async function() {
  const city = document.getElementById('cityInput').value;
  const apiKey = '0e9a31e7a0c31b9a103ef69e1a7ce780';
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  if (response.ok) {
    const data = await response.json();
    document.getElementById('weatherInfo').innerHTML =
      `<h2>${data.name}, ${data.sys.country}</h2>
       <p>Temperature: ${data.main.temp} °C</p>
       <p>Weather: ${data.weather[0].main}</p>
       <p>Description: ${data.weather[0].description}</p>`;
  } else {
    document.getElementById('weatherInfo').innerHTML =
      `<p>City not found. Please try again.</p>`;
  }
}
