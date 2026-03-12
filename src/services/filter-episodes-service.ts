import { repositoryPoadcast } from "../repositories/podcasts-repository";



export const serviceFilterEpisodes = async (poadcastName: string) => {

    const data =  await repositoryPoadcast(poadcastName);

    return data;

}