import { useState } from 'react'
import axios from 'axios'

function PrintPersons({ persons }) {
	return (
		<ol>
		{
			persons.map(p => 
				<li key={p.id}> name: {p.name}, number: {p.number}</li>
			)
		}
		</ol>
	)
}

async function getPersons() {
	const response = await axios.get("http://localhost:3001/persons");
	console.log(response.data);
}

function Filter({ search, setSearch }) {
	return (
		<input 
			placeholder="Search"
			value={search}
			onChange={(event) => setSearch(event.target.value)}
		/>
	)
}

function PersonForm({
	addPerson, newName, setNewName, newNumber, setNewNumber
}) {
	return (
		<form onSubmit={addPerson}>
			<input 
				placeholder="Name"
				value={newName} 
				onChange={(event) => setNewName(event.target.value)}
			/>
			<br/>
			<input 
				placeholder="Number"
				value={newNumber} 
				onChange={(event) => setNewNumber(event.target.value)}
			/>
			<br/>
			<button type="submit"> add person </button>
		</form>
	)
}

function Phonebook() {
	const [persons, setPersons] = useState([
		{ name: "Arto Hellas", number: "0123-456-789", id: 1}
	]);

	const [newName, setNewName] = useState('');
	const [newNumber, setNewNumber] = useState('');
	const [search, setSearch] = useState('');

	function addPerson(event) {
		event.preventDefault();

		const name = newName.trim();
		const number = newNumber.trim();

		if(!name){
			alert('Name field can\'t be empty!');
			return;
		}
		if(!number) {
			alert('Number field can\'t be empty!');
			return;
		}


		if(persons.some(p => p.name === name)) {
			setNewName('');
			alert(`${name} already exists!`);
			return;
		}

		const newID = Math.max(0, ...persons.map(p => p.id)) + 1;
		setPersons(prev => 
			[...prev, { name, number, id: newID }]
		);
		
		setNewName('');
		setNewNumber('');
	}

	const searchPersons = persons.filter(p =>
		p.name.toLowerCase().includes(search.trim().toLowerCase())
	);

	return (
		<>
			<h2> Phonebook </h2>
			<Filter search={search} setSearch={setSearch} />
			<PrintPersons persons={searchPersons} />
			<PersonForm 
				addPerson={addPerson}
				newName={newName}
				setNewName={setNewName}
				newNumber={newNumber}
				setNewNumber={setNewNumber}
			/>
		</>
	)
}

export default Phonebook
