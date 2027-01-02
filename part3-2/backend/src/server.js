const express = require('express');
const path = require('node:path');
const morgan = require('morgan');
const personsRouter = require('./routers/persons.js');

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, '../../frontend/dist')));
app.use('/persons', personsRouter);


app.use((request, response) => {
	response.status(404).send('Unknown Endpoint');
});

app.use((error, request, response, next) => {
	console.error(error.message);
	response.status(500).json({ error: 'Internal server error' });
});


const port = 6969;
app.listen(port, () => {
	console.log(`Server listening on port ${port}`);
});
