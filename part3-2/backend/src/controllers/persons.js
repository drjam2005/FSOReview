const {
    getAll,
    findByID,
    deleteByID,
    create
} = require('../models/persons.js');

const getPersons = (request, response) => {
    response.json(getAll());
}

const getInfo = (request, response) => {
    const count = getAll().length;
    const time = new Date();

    response.send(`
        <p> Phonebook has info for ${count} people</p>
        <p> time is ${time} </p>
    `)
}

const getPerson = (request, response) => {
    const id = Number(request.params.id);
    if(Number.isNaN(id)) {
        return response.status(400).json({
            error: `id must be a number!`
        });
    }

    const person = findByID(id);
    if(!person) {
        return response.status(404).json({
            error: `Person with id: ${id} doesn't exist!`
        });
    }

    response.json(person);
}

const postPerson = (request, response) => {
    const { name, number } = request.body;

    if(!name?.trim() || !number?.trim()) {
        return response.status(400).json({ error: 'must have name and number!' })
    }

    // check if such person already exists
    const existingPerson = getAll().find(p =>
        p.name.toLowerCase() === name.trim().toLowerCase()
    );

    if(existingPerson) {
        return response.status(409).json({ 
            error: `Person named ${existingPerson.name} already exists!` 
        });
    }

    const newPerson = {
        id: Math.max(...getAll().map(p => p.id), 0) + 1,
        name: name.trim(),
        number: number.trim()
    };

    create(newPerson);
    response.status(201).json(newPerson);
}

const deletePerson = (request, response) => {
    const id = Number(request.params.id);
    if(Number.isNaN(id)) {
        return response.status(400).json({
            error: `id must be a number!`
        });
    }

    // check if such person already exists
    const existingPerson = getAll().find(p =>
        p.id === id
    );

    if(!existingPerson) {
        return response.status(404).json({ 
            error: `Person with id: ${id} doesn't exist!` 
        });
    }

    deleteByID(id);

    return response.status(200).end();
}

const updatePerson = (request, response) => {
    const id = Number(request.params.id);
    if(Number.isNaN(id)) {
        return response.status(400).json({
            error: `id must be a number!`
        });
    }

    // check if such person already exists
    const existingPerson = getAll().find(p => p.id === id);

    if(!existingPerson) {
        return response.status(404).json({ 
            error: `Person with id: ${id} doesn't exist!` 
        });
    }

    const { name, number } = request.body;
    if(!name?.trim() || !number?.trim()) {
        return response.status(400).json({ error: 'must have name and number!' })
    }

    const newPerson = {
        id,
        name: name.trim(),
        number: number.trim()
    };

    deleteByID(id);
    create(newPerson);

    return response.json(newPerson);
}

const controller = {
    getPersons,
    getInfo,
    getPerson,
    postPerson,
    deletePerson,
    updatePerson
};

module.exports = controller;
