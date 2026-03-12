import fs from 'fs';
import path from 'path';
import { PoadcastModel } from '../models/podcast-model';


const pathData = path.join(__dirname, '../repositories/podcasts.json');

export const repositoryPoadcast = async  (podcastName?: string) : Promise<PoadcastModel[]> => {

    const rawdata = fs.readFileSync(pathData, 'utf-8');
    let jsonFile = JSON.parse(rawdata);

    if(podcastName) {

        jsonFile = jsonFile.filter((item: PoadcastModel) => item.podcastName === podcastName);

    }

    

    return jsonFile;

}