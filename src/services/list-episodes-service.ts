import { repositoryPoadcast } from "../repositories/poadcasts-repository";




export const serviceListEpisodes = async () => {

    const data =  await repositoryPoadcast();
    
    return data;

    
}