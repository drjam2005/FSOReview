import { useState } from 'react'

function Button({ label, val, func}) {
	return (
		<button onClick={func}>
			{label} {val}
		</button>
	)
}

function StatisticLine({ text, val }) {
	return (
		<tr> 
			<td> {text} </td>
			<td> {val} </td>
		</tr>
	)
}

function Statistics({ good, neutral, bad }) {
	const all = good + neutral + bad;
	if (all === 0) return <div> No feedback given </div>;

	const average = (good - bad) / ( all );
	const positive = (good) / (all) * 100;

	return (
		<table>
			<tbody>
				<StatisticLine text="good" val={good} />
				<StatisticLine text="neutral" val={neutral} />
				<StatisticLine text="bad" val={bad} />

				<StatisticLine text="all" val={all} />
				<StatisticLine text="average" val={average} />
				<StatisticLine text="positive" val={`${positive}%`} />
			</tbody>
		</table>
	)
}

function Unicafe() {
	const [good, setGood] = useState(0);
	const [neutral, setNeutral] = useState(0);
	const [bad, setBad] = useState(0);

	function increment(func) {
		func(prev => prev + 1);
	}

	return (
		<>
			<h1>Give feedback</h1>

			<Button label="Good" val={good} func={() => increment(setGood)} />
			<Button label="Neutral" val={neutral} func={() => increment(setNeutral)} />
			<Button label="Bad" val={bad} func={() => increment(setBad)} />

			<Statistics good={good} neutral={neutral} bad={bad} />
		</>
	)
}

export default Unicafe;
