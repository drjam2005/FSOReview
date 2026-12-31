import axios from 'axios'

const startUrl = "https://api.open-meteo.com/v1/forecast?";
const endUrl = "&current=temperature_2m,wind_speed_10m,weather_code";

async function getWeather(lat, lng) {
	const response = await axios.get(`${startUrl}latitude=${lat}&longitude=${lng}${endUrl}`);
	return response.data;
}

const Services = {
	getWeather
};

export default Services;
