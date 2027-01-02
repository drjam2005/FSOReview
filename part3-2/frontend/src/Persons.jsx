import { useState, useEffect } from 'react'
import Service from './services/persons.js'

function Button({ val, func }) {
  return (
    <button onClick={func}> {val} </button>
  )
}

function PrintPerson({ person }) {
  return (
    <li>
      {person.name}
      <Button val="DELETE" func={ () => {console.log(`to delete ${person.name}`)} } />
    </li>
  )
}

function PrintPersons({ persons }) {
  return (
    <ul>
      {persons.map( p =>
        <PrintPerson key={p.id} person={p} />
      )}
    </ul>
  )
}

function Persons() {
  const [persons, setPersons] = useState([]);

  async function getPersons() {
    const fetchedPersons = await Service.getAll();
    setPersons(fetchedPersons);
    console.log(fetchedPersons);
  }

  useEffect(() => {
    getPersons();
  }, []);

  return (
    <>
      <b> Hello, Persons! </b>

      { /* render persons list */ }
      <PrintPersons persons={persons} />
    </>
  )
}

export default Persons;

