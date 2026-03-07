import * as http from 'http';

const server = http.createServer( (request: http.IncomingMessage, response: http.ServerResponse) => {}

);

const port = process.env.PORT || 3333;

server.listen(port, () => {
        console.log(`Servidor rodando na porta ${port}}`);  

});