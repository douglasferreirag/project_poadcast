import fs from 'fs';
import path from 'path';
import { PoadcastModel } from '../models/podcast-model';


const pathData = path.join(__dirname, '../repositories/podcasts.json');

export const repositoryPoadcast = async  (podcastName?: string) : Promise<PoadcastModel[]> => {

    const language = 'utf-8'

    const rawdata = fs.readFileSync(pathData,language );

    let jsonFile = JSON.parse(rawdata);

    if(podcastName) {

        jsonFile = jsonFile.filter((item: PoadcastModel) => item.podcastName === podcastName);

    }

    

    return jsonFile;

}