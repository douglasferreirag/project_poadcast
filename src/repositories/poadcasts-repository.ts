import fs from 'fs';
import path from 'path';
import { Poadcast } from '../models/poadcast-model';


const pathData = path.join(__dirname, '../repositories/poadcasts.json');

export const repositoryPoadcast = async  () : Promise<Poadcast[]> => {

    const rawdata = fs.readFileSync(pathData, 'utf-8');
    const jsonFile = JSON.parse(rawdata);

    return jsonFile;

}