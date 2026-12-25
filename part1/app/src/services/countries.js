import axios from 'axios'

const baseUrl = "https://studies.cs.helsinki.fi/restcountries/api";

async function getAll() {
	const response = await axios.get(`${baseUrl}/all`);
	return response.data;
}

async function getCountry( countryName ) {
	const response = await axios.get(`${baseUrl}/name/${countryName.toLowerCase()}`);
	return response.data;
}

const Services = {
	getAll,
	getCountry
};

export default Services;
