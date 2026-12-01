import {loadDocument} from "./loadDocument.js";
import {chunkDocument} from "./chunkDocument.js";
import {createEmbeddings} from "./createEmbeddings.js";
import {storeEmbedding} from "./storeEmbedding.js";


await indexDocuments("./src/docs/dario.txt");
await indexDocuments("./src/docs/musk.txt");

async function indexDocuments(filePath){
const data = await loadDocument(filePath);

const chunks = chunkDocument(data);

const embeddings = await createEmbeddings(chunks);

await storeEmbedding(filePath,chunks,embeddings);
}