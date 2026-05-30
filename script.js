async function fetchWeatherData(city) {
  const apiKey = 'YOUR_API_KEY';
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    
    // Check if the HTTP status code is in the 200–299 range
    if (!response.ok) {
      throw new Error(`City not found or server error (Status: ${response.status})`);
    }

    const data = await response.json();
    
    // Process and extract the nested JSON properties
    renderWeather({
      cityName: data.name,
      temp: data.main.temp,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      condition: data.weather[0].main
    });

  } catch (error) {
    // Catches both network failures and thrown response errors
    showError(error.message);
  }
}