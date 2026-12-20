import { useState } from 'react'

function Person({ id, name, age, incrementAge, decrementAge, handleDelete }) {
	return (
		<li> {name} {age}
			<button onClick={() => incrementAge(id)}> increment </button>
			<button onClick={() => decrementAge(id)}> decrement </button>
			<button onClick={() => handleDelete(id)}> delete </button>
		</li> 
	)
}

function Manager() {
	const [people, setPeople] = useState([
	    { id: 1, name: 'James', age: 21 },
		{ id: 2, name: 'John', age: 25 },
		{ id: 3, name: 'Jane', age: 23 }
	]);

	const [name, setName] = useState('');
	const [age, setAge] = useState(0);
	const [valid, setValid] = useState('');

	// event stuff
	function eventHandler(event) {
		setName(event.target.value);
	}

	function ageHandler(event) {
		setAge(event.target.valueAsNumber);
	}

	function handleSubmit(event) {
		event.preventDefault();
		if (!name?.trim()) {
			setValid('name');
			return;
		}
		if (age < 0 || Number.isNaN(age)) {
			setValid('age');
			return;
		}
		// append stuff
		setPeople(prev => [...prev, { id:
			Math.max(0, ...prev.map(p => p.id)) + 1
		, name: name, age: age}]);
		setName('');
		setAge(0);
		setValid('');
	}

	function handleDelete( personID ) {
		setPeople(prev => prev.filter(p => p.id !== personID));
	}

	function incrementAge( personID ) {
		setPeople(prev => 
			prev.map(p => p.id === personID ? {...p, age: p.age + 1} : p )
		);
	}

	function decrementAge( personID ) {
		setPeople(prev => 
			prev.map(p => p.id === personID ? {...p, age: p.age - 1 < 0 ? 0 : p.age - 1} : p )
		);
	}

	return (
		<> 
		{people.length > 0 ?  (
				<ul>
					{people.map(p => <Person key={p.id} id={p.id} name={p.name} age={p.age} incrementAge={incrementAge} decrementAge={decrementAge} handleDelete={handleDelete}/>)}
				</ul>
			) : (
				<p> No people found. </p>
			)
		}
			<form onSubmit={handleSubmit}>
				<input type="text" value={name} onChange={eventHandler}/>
				<input type="number" value={age} onChange={ageHandler}/>
				<button type="submit"> add person </button>
			</form>
			{valid?.trim() && <h3> invalid {valid}!</h3>}
		</>
	)
}


function App() {
	return (
	<>
		<Manager />
	</>
	)
}

export default App
