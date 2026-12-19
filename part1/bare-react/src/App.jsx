import { useState } from 'react'

function Counter() {
	const [currentCount, setCount] = useState(0);

	console.log('Rendering:', currentCount);

	function increment() {
		console.log('Before:', currentCount);
		setCount(count => count + 1);
		console.log('After:', currentCount);
	}

	return (
		<>
			<button onClick={increment}>
				Count: {currentCount}
			</button>
		</>
	)
}

function FruitList() {
	const fruits = [
		{ id: 1, name: 'Apple' },
		{ id: 2, name: 'Banana' },
		{ id: 3, name: 'Apple' },
	];

	return (
		<ul>
		{
			fruits.map(fruit => <li key={fruit.id}> {fruit.name} </li>)
		}
		</ul>
	)

}

function NameInput() {
	const [name, setName] = useState('');
	const [display, setDisplay] = useState('');

	function eventHandler(event) {
		setName(event.target.value);
	}

	function resetName() {
		setName('');
		setDisplay('');
	}

	function handleSubmit(event) {
		event.preventDefault();
		setDisplay(name);
	}

	return (
	<>
		<p>Hello, {display}!</p>
		<form onSubmit={handleSubmit}>
			<input
				type="text"
				value={name}
				onChange={eventHandler}
			/>

			<button type="button" onClick={resetName}> Reset </button>
			<button type="submit"> Submit </button>
		</form>
	</>
	)
}

function App() {
	return (
		<>
			<Counter />
			<FruitList />
			<NameInput />
		</>
	)
}

export default App
