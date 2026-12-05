import ImageKit from '@imagekit/nodejs';
import {config} from '../config/config.js';
const client = new ImageKit({
  privateKey: config.IMAGEKIT_API_KEY, 
});

// const response = await client.files.upload({
//   file: fs.createReadStream('path/to/file'),
//   fileName: 'file-name.jpg',
// });

// console.log(response);

export async function uploadFile({buffer,fileName,folder="aura"}){
  const result = await client.files.upload({
    file: await ImageKit.toFile(buffer),
    fileName, 
    folder
  });
  return result;
}
