function Header({ course }) {
	return (
		<h1> {course} </h1>
	)
}

function Content({ contents }) {
	return (
		<> 
			<Part name={contents[0].name} count={contents[0].count} />
			<Part name={contents[1].name} count={contents[1].count} />
			<Part name={contents[2].name} count={contents[2].count} />
		</>
	)
}

function Total({ contents }) {
	let total = 0;
	total =
		contents[0].count + 
		contents[1].count + 
		contents[2].count;
	return (
		<>
			<h4> Total: {total} </h4>
		</>
	)
}

function Part({ name, count }) {
	return (
		<h4> {name}, {count} </h4>
	)
}

function App() {
	const course1 = "myCourse1";

	const contentStuff = [
		{name: "myCourse1", count: 1},
		{name: "myCourse2", count: 2},
		{name: "myCourse3", count: 3},
	];

	return (
	<>
		<Header course={course1} />

		<Content contents={contentStuff} />

		<Total contents={contentStuff} />
	</>
	)
}

export default App
