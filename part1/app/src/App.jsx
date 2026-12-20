function Header({ name }) {
	return (
		<h1> {name} </h1>
	)
}

function Content({ parts }){
	return (
		<> 
			{parts.map(p => 
				<Part key={p.name} name={p.name} count={p.count} />
			)}
		</>
	)
}

function Total({ parts }){
	const total = parts.reduce((acc, elem) => acc + elem.count, 0);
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
	const courseName = "myCourse";

	const part1 = {name: "myCourse1", count: 1};
	const part2 = {name: "myCourse2", count: 2};
	const part3 = {name: "myCourse3", count: 3};

	const parts = [
		part1,
		part2,
		part3
	];

	const course = { name: courseName, parts };

	return (
		<>
			<Header name={course.name} />
			<Content parts={course.parts} />
			<Total parts={course.parts} />
		</>
	)
}

export default App
