import { repositoryPoadcast } from "../repositories/podcasts-repository";




export const serviceListEpisodes = async () => {

    const data =  await repositoryPoadcast();
    
    return data;

    
}