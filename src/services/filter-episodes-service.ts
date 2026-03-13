import { IncomingMessage } from "http";
import { repositoryPoadcast } from "../repositories/podcasts-repository";
import { FilterPodcastModel } from "../models/filter-podcast-model";
import { StatusCode } from "../utils/status-code";



export const serviceFilterEpisodes = async (poadcastName: string | undefined) : Promise<FilterPodcastModel> => {


    // Defini a interface de controle

    let responseFormat: FilterPodcastModel = {

        statusCode: 0,

        body: [],

    }

    // buscando os dados

    const queryString = poadcastName?.split('?p=')[1]|| "";

    const data =  await repositoryPoadcast(queryString);

    // verifica se tem conteúdo

    responseFormat.statusCode = data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT;


    responseFormat.body = data;



    return responseFormat;

}