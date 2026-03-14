import { IncomingMessage } from "http";
import { repositoryPoadcast } from "../repositories/podcasts-repository";
import { PodcastTransferModel } from "../models/filter-podcast-model";
import { StatusCode } from "../utils/status-code";



export const serviceFilterEpisodes = async (poadcastName: string | undefined) : Promise<PodcastTransferModel> => {


    // Defini a interface de controle

    let responseFormat: PodcastTransferModel = {

        statusCode: 0,

        body: [],

    }

    // buscando os dados

    const queryString = poadcastName?.split('?p=')[1]|| "";

    const data =  await repositoryPoadcast(queryString);

    responseFormat = {

        statusCode : data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,

        body : data,

    }



    return responseFormat;

}