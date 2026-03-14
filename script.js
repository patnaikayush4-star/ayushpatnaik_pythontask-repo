// --- Replace this line with your actual API key ---
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"; 
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Function to handle the actual weather fetch
const fetchRealWeather = async (city) => {
    // 1. Construct the API URL
    const url = `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`;
    
    // Clear previous results and show loading
    weatherResultsDiv.innerHTML = '<h2>Loading...</h2>'; 
    errorMessage.textContent = ''; 

    try {
        // 2. Use the 'fetch' command to send the request
        const response = await fetch(url);
        
        // 3. Check for errors (e.g., City Not Found = status 404)
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`City "${city}" not found. Please check the spelling.`);
            }
            throw new Error('An unexpected error occurred while fetching data.');
        }

        // 4. Convert the response data to a JavaScript object (JSON)
        const data = await response.json();
        
        // 5. Format and Display the data
        const formattedData = {
            name: data.name,
            date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
            tempC: Math.round(data.main.temp), // Round temperature for display
            description: data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1),
            icon: getWeatherIcon(data.weather[0].icon), // Function to get an emoji icon
            humidity: data.main.humidity,
            windSpeed: data.wind.speed * 3.6, // Convert m/s to km/h
            pressure: data.main.pressure
        };

        displayWeather(formattedData);

    } catch (error) {
        // Display the error message in the designated area
        errorMessage.textContent = error.message;
        weatherResultsDiv.innerHTML = '<p>Enter a city above to see details.</p>';
    }
};

// --- Helper function to map API icons to emojis ---
const getWeatherIcon = (iconCode) => {
    switch (iconCode) {
        case '01d': return '☀️'; // Clear Sky Day
        case '01n': return '🌙'; // Clear Sky Night
        case '04d':
        case '04n': return '☁️'; // Broken Clouds
        case '09d':
        case '09n': return '🌧️'; // Shower Rain
        case '10d':
        case '10n': return '☔'; // Rain
        case '13d':
        case '13n': return '❄️'; // Snow
        default: return '❓'; // Default Unknown
    }
}

// --- UPDATE THE EVENT LISTENER ---
const handleWeatherSearch = () => {
    const city = cityInput.value.trim();
    
    if (city === '') {
        // Same validation as before
        errorMessage.textContent = 'Please enter a city name.';
        weatherResultsDiv.innerHTML = '<p>Enter a city above to see details.</p>';
        return;
    }
    
    // CALL THE REAL FETCH FUNCTION
    fetchRealWeather(city);
};

fetchWeatherBtn.addEventListener('click', handleWeatherSearch);
// Allows search on Enter key press
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleWeatherSearch();
        }
    });
    
    // --- Simulated API Fetch and Display ---
    const simulateWeatherFetch = (city) => {
        // Clear previous results before showing new ones
        weatherResultsDiv.innerHTML = '<h2>Loading...</h2>'; 
        
        // Simulating a network delay
        setTimeout(() => {
            if (city.toLowerCase() === 'notfound') {
                // 2. Display Error Message (City Not Found)
                errorMessage.textContent = `City "${city}" not found. Please check the spelling and try again.`;
                weatherResultsDiv.innerHTML = '<p>Enter a city above to see details.</p>';
            } else {
                // Mock Weather Data (for a valid city)
                const mockData = {
                    name: city.charAt(0).toUpperCase() + city.slice(1),
                    date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
                    tempC: 18 + Math.floor(Math.random() * 10), // Temp between 18 and 28
                    description: (city.length % 2 === 0) ? 'Clear Sky' : 'Partly Cloudy',
                    icon: (city.length % 2 === 0) ? '☀️' : '⛅',
                    humidity: 65,
                    windSpeed: 8.5,
                    pressure: 1012
                };

                displayWeather(mockData);
            }
        }, 1000); // Wait 1 second
    };

    // Function to handle the dynamic display of results (Core Feature 3)
    const displayWeather = (data) => {
        weatherResultsDiv.innerHTML = `
            <div class="weather-header">
                <h3>${data.name}</h3>
                <p>${data.date}</p>
                <h1>${data.tempC}°C</h1>
            </div>
            
            <div class="weather-body">
                <p class="description">${data.icon} ${data.description}</p>
                <div class="metrics">
                    <p>Humidity: <span>${data.humidity}%</span></p>
                    <p>Wind Speed: <span>${data.windSpeed} km/h</span></p>
                    <p>Pressure: <span>${data.pressure} hPa</span></p>
                </div>
            </div>
        `;
    };