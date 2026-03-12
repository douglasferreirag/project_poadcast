import { IncomingMessage } from "http";
import { repositoryPoadcast } from "../repositories/podcasts-repository";



export const serviceFilterEpisodes = async (poadcastName: string | undefined) => {

     const queryString = poadcastName?.split('?p=')[1]|| "";

    const data =  await repositoryPoadcast(queryString);

    return data;

}