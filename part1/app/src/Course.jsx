function Header({ name }) {
	return (
		<h1> {name} </h1>
	)
}

function Content({ parts }){
	return (
		<> 
			{parts.map(p => 
				<Part key={p.id} name={p.name} count={p.exercises} />
			)}
		</>
	)
}

function Total({ parts }){
	const total = parts.reduce((acc, elem) => acc + elem.exercises, 0);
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

function Course({ course }) {
	return (
		<>
			<Header name={course.name} />
			<Content parts={course.parts} />
			<Total parts={course.parts} />
		</>
	)
}

export default Course;
