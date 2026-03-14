import { PodcastTransferModel } from "../models/podcasttransfer-model ";
import { repositoryPoadcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";




export const serviceListEpisodes = async () : Promise<PodcastTransferModel> => {

    // Define o contrato
    
    let responseFormat: PodcastTransferModel = {
    
            statusCode: 0,
    
            body: [],
    
            
    }

    // Busco os dados

    const data =  await repositoryPoadcast();

    // Verifico tipo de resposta


    responseFormat = {

        statusCode : data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,

        body : data,

    }

     


    return responseFormat;

    
}