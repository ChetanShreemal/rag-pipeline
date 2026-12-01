import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
import { randomUUID } from "node:crypto";

const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const collectionName = "people";
const vectorSize = 768;

async function ensureCollection() {
    const { exists } = await qdrant.collectionExists(collectionName);

    if (!exists) {
        await qdrant.createCollection(collectionName, {
            vectors: { size: vectorSize, distance: "Cosine" },
        });
        return;
    }

    const collection = await qdrant.getCollection(collectionName);
    const vectors = collection.config.params.vectors;

    if (
        typeof vectors !== "object" ||
        vectors === null ||
        !("size" in vectors) ||
        vectors.size !== vectorSize
    ) {
        throw new Error(
            `Qdrant collection "${collectionName}" must use a single ${vectorSize}-dimension vector.`
        );
    }
}

export async function storeEmbedding(filepath, chunks, embeddings) {
    await ensureCollection();

    if (chunks.length !== embeddings.length) {
        throw new Error("The number of chunks must match the number of embeddings.");
    }

    const points = chunks.map((chunk, index) => ({
        id: randomUUID(),
        vector: embeddings[index],
        payload: { text: chunk, filepath, paragraph: index + 1 },
    }));

    await qdrant.upsert(collectionName, { points });
    console.log(`Stored ${points.length} embeddings for ${filepath}`);
}