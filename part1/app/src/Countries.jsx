import { useState, useEffect } from 'react'
import Services from './services/countries.js'
import Weather from './services/weather.js'

const weatherIcons = new Map([
	[0, "☀️"],
	[1, "🌤️"],
	[2, "⛅"],
	[3, "☁️"],
	[45, "🌫️"], [48, "🌫️"], // Fog
	[51, "🌦️"], [53, "🌦️"], [55, "🌦️"], // Drizzle
	[56, "🌧️🧊"], [57, "🌧️🧊"], // Freezing drizzle
	[61, "🌧️"], [63, "🌧️"], [65, "🌧️"], // Rain
	[66, "🌧️🧊"], [67, "🌧️🧊"], // Freezing rain
	[71, "🌨️"], [73, "🌨️"], [75, "🌨️"], // Snowfall
	[77, "❄️"], // Snow grains
	[80, "🌦️"], [81, "🌧️"], [82, "🌧️"], // Rain showers
	[85, "🌨️"], [86, "🌨️"], // Snow showers
	[95, "⛈️"], [97, "⛈️"], // Thunderstorms
	[96, "⛈️🧊"], [99, "⛈️🧊"] // Thunderstorms with hail
]);

function RenderSingularCountry({ country }) {
	const countryName = country.name.common;
	const capital = country.capital[0];

	const [lat, lng] = country.capitalInfo.latlng;

	const [weather, setWeather] = useState(null);

	useEffect(() => {
		Weather.getWeather(lat, lng).then(data => 
			{
				setWeather(data.current);
				console.log(data.current);
			}
		);

	}, [lat, lng]);

	console.log(country);
	return (
		<>
		<b> Country: {countryName} </b>

		<br/>
		<b> Flag </b>
		<br/>
		<img src={country.flags.png} alt={country.flag}/>
		<br/>
		<b> Languages </b>
		<ul>
		{Object.values(country.languages).map(l => 
			<li key={l}>{l}</li>
		)}
		</ul>

		<b> Capital </b>
		<ul>
			{capital}
		</ul>
		<b> Capital Location: {lat}, {lng} </b>
		<br/>

		<b> Area: {country.area} km^2 </b>
		{weather && 
			<>
			<b> Weather </b>
			<p>
				Weather in {capital}
				<br/>
				Temp: {weather.temperature_2m} C {weatherIcons.get(weather.weather_code) ?? "?"}
				<br/>
				Wind Speed: {weather.wind_speed_10m}
			</p>
			</>
		}
		</>
	);
}


function Field({ country, setter }) {
	return (
		<>
			{country.name.common}
			<button onClick={() => setter(country.name.common)}>
				Show
			</button>
		</>
	)
}

function RenderCountries({ countries, search, setSearch }) {
	const len = countries.length;

	if(len > 10) {
		return (
			<b> Please narrow down your search. </b>
		);
	} else if(len <= 10 && len >= 2) {
		for(const country of countries) {
			if(country.name.common.trim().toLowerCase() === search.trim().toLowerCase()) {
				return <RenderSingularCountry country={country} />
			}
		}
		return (
			<ul>
			{countries.map(c => 
				<li key={c.cca3}>
				<Field country={c} setter={setSearch} />
				</li>
			)
			}
			</ul>
		)
	} else if (len === 1){
		return <RenderSingularCountry country={countries[0]} />
	} else {
		return (
			<b> No Country found matching that name</b>
		);
	}
}

function App() {
	const [countries, setCountries] = useState([]);
	const [search, setSearch] = useState('');

	function handleEvent(event) {
		setSearch(event.target.value);
	}

	useEffect(() => {
		Services.getAll().then(data => {
				setCountries(data);
			});
	}, []);

	const searchResults = countries.filter(c => 
				c.name.common.toLowerCase().trim()
				.includes(search.trim().toLowerCase()));
	return (
		<>
			{ /* search stuff */ }
			<input 
				value={search}
				onChange={handleEvent}
			/>

			<br/>

			<RenderCountries countries={searchResults} search={search} setSearch={setSearch}/>
		</>
	)

}

export default App;
