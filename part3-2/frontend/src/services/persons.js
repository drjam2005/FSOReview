import axios from 'axios'

const baseUrl = "/persons";

async function getAll() {
  const persons = await axios.get(baseUrl);
  return persons.data;
}

const Service = {
  getAll
};

export default Service;
