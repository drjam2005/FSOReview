import axios from 'axios'

const baseUrl = "http://localhost:3001/persons";

async function getAll() {
	const response = await axios.get(baseUrl);
	return response.data;
}

async function update(id, body) {
	const response = await axios.put(`${baseUrl}/${id}`, body); return response.data;
}

async function create(name, number) {
	const response = await axios.post(baseUrl, { name, number });
	return response.data;
}

async function remove(id) {
	const response = await axios.delete(`${baseUrl}/${id}`);
	return response.status;
}


const Server = {
	getAll,
	create,
	remove,
	update
};

export default Server;
