const personsRouter = require('express').Router();

let persons = [
    { id: 1, name: 'Arto Hellas', number: '040-123456' },
    { id: 2, name: 'Ada Lovelace', number: '39-44-5323523' }
];

personsRouter.get('/', (request, response) => {
    response.json(persons);
});

personsRouter.get('/:id', (request, response) => {
    const id = Number(request.params.id);
    const person = persons.find(p => p.id === id);
    if(!person) {
        return response.status(404).json({
            error: `Person with id ${id} not found!`
        });
    }

    response.json(person);
});

personsRouter.post('/', (request, response) => {
    const { name, number } = request.body;

    if(!name || !number) {
        return response.status(400).json({ error: 'must have name and number!' });
    }
    
    // find if such person with name exists
    const existingPerson = persons.find(p => 
        p.name.trim().toLowerCase() === name.trim().toLowerCase()
    );

    if(existingPerson) {
        response.status(409).json({ error: `Person with ${name.trim()} already exists!` });
        return;
    }

    const newPerson = {
        id: Math.max(...persons.map(p => p.id), 0) + 1,
        name: name.trim(),
        number: number.trim()
    };

    persons = [...persons, newPerson];

    return response.status(201).json(newPerson);
});

personsRouter.delete('/:id', (request, response) => {
    const id = Number(request.params.id);
    // find if such person with id exists
    const existingPerson = persons.find(p => 
        p.id === id
    );

    if(!existingPerson) {
        response.status(404).json({ error: `Person with ${id} doesn't exist!` });
        return;
    }

    persons = persons.filter(p => p.id !== id);

    return response.status(200).end();
});

personsRouter.put('/:id', (request, response) => {
    const id = Number(request.params.id);
    const { name, number } = request.body;

    if(!name || !number) {
        return response.status(400).json({ error: 'must have name and number!' });
    }

    const existingPerson = persons.find(p => 
        p.id === id
    );

    if(!existingPerson) {
        response.status(404).json({ error: `Person with ${id} doesn't exist!` });
        return;
    }

    const newPerson = {
        id,
        name: name.trim(),
        number: number.trim()
    };

    // update the thing
    persons = persons.map(p => 
        p.id === id ? 
        newPerson
        : p
    );

    return response.status(200).json(newPerson);
});

module.exports = personsRouter;
