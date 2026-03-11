import fs from 'fs';
import path from 'path';
import { PoadcastModel } from '../models/poadcast-model';


const pathData = path.join(__dirname, '../repositories/poadcasts.json');

export const repositoryPoadcast = async  (poadcastName?: string) : Promise<PoadcastModel[]> => {

    const rawdata = fs.readFileSync(pathData, 'utf-8');
    let jsonFile = JSON.parse(rawdata);

    if(poadcastName) {

        jsonFile = jsonFile.filter((item: PoadcastModel) => item.poadcastName === poadcastName);

    }

    

    return jsonFile;

}