import * as http from 'http';
import { HttpMethod } from './utils/http-methods';
import { Routes } from './routes/routes';
import { getFilterEpisodes, getListEpisodes } from './controllers/podcast - controller';

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {


        //Query String

        const[baseUrl, queryString] = request.url?.split('?') ?? ["", ""];


        // Listar poadcasts

        if(request.method === HttpMethod.GET && baseUrl=== Routes.LIST) {

             await getListEpisodes(request,response);   


        }

        if(request.method === HttpMethod.GET && baseUrl=== Routes.EPISODE) {

             await getFilterEpisodes(request,response);   


        }

}