import { useState, useEffect } from 'react'
import Services from './services/countries.js'

function RenderSingularCountry({ country }) {
	return (
		<>
		<b> Country: {country.name.common} </b>
		</>
	);
}


function RenderCountries({ countries, search }) {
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
					{c.name.common}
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

			<RenderCountries countries={searchResults} search={search}/>
		</>
	)

}

export default App;
