import http from 'node:http'

const server = http.createServer((request, response) => {
	switch(request.method) {
		case "GET":
			{
				switch(request.url) {
					case "/persons":
						response.writeHead(200, { 'Content-Type': 'text/plain' });
						response.end('you requested /persons');
						break;
					case "/about":
						response.writeHead(200, { 'Content-Type': 'text/plain' });
						response.end('you requested /about');
						break;
					default:
						response.writeHead(404, { 'Content-Type': 'text/plain' });
						response.end('Content not found!!!');
						break;
				}
				break;
			}
		case "POST": {
			let body = '';

			request.on('data', chunk => {
				body += chunk;
			});

			request.on('end', () => {
				response.writeHead(200, { 'Content-Type': 'text/plain' });
				response.end(`you posted with ${body}\n`);
			});
			break;
		}
	}
});

const port = 3002;
server.listen(port, () => {
	console.log(`Server listening on port ${port}`);
});
