import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import Server from './services/persons.js'
import './Phonebook.css'

function Button({ person, setPersons }) {
	return (
		<button onClick={

			async () => {
				if(window.confirm(`Delete ${person.name}?` )) {
					try {
						await Server.remove(person.id);
						setPersons((await Server.getAll()) );
					} catch (error) {
						console.error(error);
					}
				}
			}
		}>
		DELETE
		</button>
	)
}


function PrintPersons({ persons, setPersons}) {
	return (
		<ol>
		{
			persons.map(p => 
				<li key={p.id}> 
					name: {p.name}, number: {p.number}
					<Button person={p} setPersons={setPersons}/>
				</li>
			)
		}
		</ol>
	)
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
	const [persons, setPersons] = useState([]);
	const [newName, setNewName] = useState('');
	const [newNumber, setNewNumber] = useState('');
	const [search, setSearch] = useState('');
	const [notif, setNotif] = useState({
		type: 'success',
		message: ''
	});
	const timerID = useRef(null);

	useEffect(() => {
		getPersons(setPersons)
	}, []);

	function showNotification(message, type = 'success') {
		setNotif({ type, message });
		clearTimeout(timerID.current);
		timerID.current = setTimeout(() => setNotif({ type: `success`, message: ``}), 5000);
	}

	async function getPersons(setPersons) {
		const persons = await Server.getAll();
		setPersons(persons);
	}

	async function addPerson(event) {
		event.preventDefault();

		const name = newName.trim();
		const number = newNumber.trim();

		if(!name) {
			alert("Name must not be empty!");
			return;
		}

		if(!number) {
			alert("Number must not be empty!");
			return;
		}

		const existingPerson = persons.find(p => p.name.toLowerCase() === name.toLowerCase());
		if (existingPerson) {
			// find id of person
			if(window.confirm(`${existingPerson.name} already exists. Replace their number?`)) {
				try {
					const updatedPerson = await Server.update(existingPerson.id, {...existingPerson, number });
					console.log(updatedPerson);
					setPersons(prev => prev.map(p => p.id !== updatedPerson.id ? p : updatedPerson));
					setNewName('');
					setNewNumber('');

					showNotification(`Updated ${name}!`);
				} catch (error) {
					if(error.response?.status === 404) {
						console.error(`${error}: not found!`);
						setPersons(prev => prev.filter(p => 
							p.id !== existingPerson.id
						));
						showNotification(`Information of ${existingPerson.name} is gone from the server!`, `error`);
					} else {
						console.error(`${error}: undefined error!`);
					}
				}
			}
			return;
		}

		try {
			const person = await Server.create(name, number);
			setPersons(prev => [...prev, person]);
			setNewName('');
			setNewNumber('');
			showNotification(`Added ${name}!`);
		} catch (error) {
			console.error(error);
		}
	}

	const searchPersons = persons.filter(p =>
		p.name.toLowerCase().includes(search.trim().toLowerCase())
	);

	return (
		<>
			<h2> Phonebook </h2>
			<Filter search={search} setSearch={setSearch} />
			<PrintPersons persons={searchPersons} setPersons={setPersons}/>
			<PersonForm 
				addPerson={addPerson}
				newName={newName}
				setNewName={setNewName}
				newNumber={newNumber}
				setNewNumber={setNewNumber}
			/>


			{ notif.message && <div className={notif.type}> {notif.message} </div> }
		</>
	)
}

export default Phonebook
