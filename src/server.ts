import * as http from 'http';

import {getListEpisodes} from './controllers/poadcast - controller';



const server = http.createServer( async (req: http.IncomingMessage, res: http.ServerResponse) => {

        if(req.method === 'GET'){

             await getListEpisodes(req,res);   


        }

}

);

const port = process.env.PORT || 3333;

server.listen(port, () => {
        console.log(`Servidor rodando na porta ${port}}`);  

});