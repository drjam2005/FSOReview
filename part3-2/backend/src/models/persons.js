let persons = [
    { id: 1, name: 'Arto Hellas', number: '040-123456' },
    { id: 2, name: 'Ada Lovelace', number: '39-44-5323523' }
];

const getAll = () => {
    return persons;
}

const findByID = (id) => {
    return persons.find(p =>p.id === id);
}

const deleteByID = (id) => {
    const originalLength = persons.length;
    persons = persons.filter(p => p.id !== id);
    return persons.length < originalLength;
}

const create = (person) => {
    persons = [...persons, person];
    return person;
}

module.exports = {
    getAll,
    findByID,
    deleteByID,
    create
};
