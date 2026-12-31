# Part 3 — Programming a server with NodeJS and Express

Course: [Full Stack Open Part 3](https://fullstackopen.com/en/part3)

Parts 1 and 2 are complete. Start here with Node.js and Express basics. See [the progress tracker](../PROGRESS.md).

## Resume here

The learner has implemented a C server using sockets. Part 3a paused at this introductory example before starting a backend project.

```js
const http = require('node:http')

const server = http.createServer((request, response) => {
    response.writeHead(200, { 'Content-Type': 'text/plain' })
    response.end('Hello World')
})

server.listen(3001)
```

How does Node know which function to run when an HTTP request arrives, without you writing an explicit `accept()` loop?

The Phonebook mock server also uses port 3001. If it is running, stop it or choose another port before starting this example.

## Questions to revisit

How can the backend enforce unique contact names if two clients submit the same name concurrently? Revisit the [Phonebook service](../part1/app/src/services/persons.js) when implementing the API.

## Exercise work
