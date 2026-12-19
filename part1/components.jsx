import { useState } from 'react'

function Counter() {
	const [currentCount, setCount] = useState(0);

	function increment() {
		setCount(currentCount => currentCount + 1);
	}

	const isReached = currentCount >= 5;

	return (
		<>
			<button onClick={increment}>
				Count: {currentCount}
			</button>

			{isReached ? <p>Goal reached!</p> : <p>Keep going!</p>}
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

	function displaySet() {
		setDisplay(name);
	}

	return (
	<>
		<p>Hello, {display}!</p>
		<input 
			type="text"
			value={name}
			onChange={eventHandler}
		/>
		<button onClick={displaySet}>
		Submit
		</button>
	</>
	)
}
function App() {
	return (
		<main>
			<Counter />
			<FruitList />
			<NameInput>
		</main>
	)
}
