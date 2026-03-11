import { repositoryPoadcast } from "../repositories/poadcasts-repository";



export const serviceFilterEpisodes = async (poadcastName: string) => {

    const data =  await repositoryPoadcast(poadcastName);

    return data;

}