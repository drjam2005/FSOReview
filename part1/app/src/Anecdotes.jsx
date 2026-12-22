import { useState } from 'react'

function Anecdotes() {
	const anecdotes = [ 
		"my anecdote 1",
		"my anecdote 2",
		"my anecdote 3"
	];

	const [votes, setVotes] = useState(Array(anecdotes.length).fill(0));
	const [selected, setSelected] = useState(0);

	function nextAnecdote() {
		setSelected(Math.floor(Math.random() * anecdotes.length));
	}

	const max = Math.max(...votes);
	const maxIndex = votes.indexOf(max);

	function performVote() {
		setVotes(prev => 
			prev.map((v, i) => i === selected ? v + 1 : v)
		);
	}

	return (
		<>
			<h1>Anecdotes</h1>

			<button onClick={nextAnecdote}>
				Next anecdote
			</button>
			<button onClick={performVote}>
				Vote
			</button>

			<h3>
				selected: {anecdotes[selected]} <br />
				votes: {votes[selected]}
			</h3>

			<h3>
				highest voted anecdote: {anecdotes[maxIndex]} <br />
				votes: {votes[maxIndex]}
			</h3>
		</>
	)
}

export default Anecdotes;
