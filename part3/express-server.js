const personsRouter = require('./routers/persons.js');
const express = require('express');
const morgan = require('morgan');
const path = require('node:path');
const app = express();

app.use(express.json());
app.use('/api/persons', personsRouter);
app.use(express.static(path.join(__dirname, '../part1/app/dist')));
app.use(morgan('dev'));

app.get('/about', (request, response) => {
	response.send('About this server');
});

app.get('/hello/:name', (request, response) => {
	response.send(`Hello ${request.params.name}\n`);
});

app.use((request, response) => {
	response.status(404).send('Unknown Endpoint');
});

app.use((error, request, response, next) => {
	console.error(error.message);
	response.status(500).json({ error: 'Internal server error' });
});

const port = 3002;
app.listen(port, () => {
	console.log(`Server running on port ${port}`);
});
