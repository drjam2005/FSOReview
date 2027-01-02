const personsRouter = require('express').Router();
const controller = require('../controllers/persons.js');

personsRouter.get('/', controller.getPersons);
personsRouter.get('/info', controller.getInfo);
personsRouter.get('/:id', controller.getPerson);
personsRouter.post('/', controller.postPerson);
personsRouter.delete('/:id', controller.deletePerson);
personsRouter.put('/:id', controller.updatePerson);

module.exports = personsRouter;
