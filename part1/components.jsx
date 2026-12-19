import { useState } from 'react'

function Counter() {
	const [currentCount, setCount] = useState(0);

	function increment() {
		setCount(currentCount => currentCount + 1);
	}

	return (
		<button onClick={increment}>
			Count: {currentCount}
		</button>
	)
}

function App() {
	return (
		<main>
			<Counter />
		</main>
	)
}
