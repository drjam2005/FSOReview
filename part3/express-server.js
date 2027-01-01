const express = require('express');
const app = express();

let persons = [
    { id: 1, name: 'Arto Hellas', number: '040-123456' },
    { id: 2, name: 'Ada Lovelace', number: '39-44-5323523' }
];

app.use(express.json());

app.use((request, response, next) => {
	console.log(request.method, request.path);
	next();
});

app.get('/about', (request, response) => {
	response.send('About this server');
});

app.get('/hello/:name', (request, response) => {
	response.send(`Hello ${request.params.name}\n`);
});

app.get('/api/persons', (request, response) => {
	response.json(persons);
});

app.get('/api/persons/:id', (request, response) => {
	const id = Number(request.params.id);

	// get person object
	const person = persons.find(p => p.id === id);
	if(!person) {
		response.status(404).json({ error: `Person with id ${id} does not exist!`});
		return;
	}

	response.json(person);
});

app.post('/api/persons', (request, response) => {
	const name = request.body.name;
	const number = request.body.number;

	if(!name || !number) {
		response.status(400).json({
			error: 'must have name and number!'
		});

		return;
	}


	const normalizedName = name.trim().toLowerCase();
	const existingPerson = persons.find(p => 
		p.name.trim().toLowerCase() === normalizedName
	);

	if(existingPerson) {
		response.status(409).send(`Person with name: ${name} already exists!`);
		return;
	}

	const person = {
		id: Math.max(...persons.map(p => p.id), 0) + 1,
		name: name.trim(), number: number.trim(),
	};
	persons = [...persons, person];

	response.status(201).json(person);
});

app.delete('/api/persons/:id', (request, response) => {
	const idToDelete = Number(request.params.id);

	// does person exist?
	const person = persons.find(p => p.id === idToDelete);
	if(!person) {
		// idk what to return, maybe 404?
		response.status(404).send({ error: `Person with id ${idToDelete} not found!` });
		return;
	}

	persons = persons.filter(p => p.id !== idToDelete);
	response.status(200).end();
});

app.put('/api/persons/:id', (request, response) => {
	const idToUpdate = Number(request.params.id);

	const {name, number} = request.body;

	if(!name || !number) {
		response.status(400).send({ error: 'must have name and number!' });
		return;
	}

	const person = persons.find(p => p.id === idToUpdate);
	if(!person) {
		// idk what to return, maybe 404?
		response.status(404).send({ error: `Person with id ${idToUpdate} not found!` });
		return;
	}

	persons = persons.map(p => 
		p.id === idToUpdate ? 
		{...p, name: name.trim(), number: number.trim() }
		: p
	);

	response.json(persons.find(p => p.id === idToUpdate));
});

app.use((request, response) => {
	response.status(404).send('Unknown Endpoint');
});

const port = 3002;
app.listen(port, () => {
	console.log(`Server running on port ${port}`);
});
