import http from 'node:http'

const server = http.createServer((request, response) => {
	if(request.method == 'GET') {
		if(request.url == '/persons') {
			response.end("persons po\n");
		} else if(request.url == '/about') {
			response.end("about po\n");
		}
	} else if (request.method == 'POST') {
	}
});

const port = 6767;
server.listen(port, () => {
	console.log(`Server running on port ${port}`);
});
