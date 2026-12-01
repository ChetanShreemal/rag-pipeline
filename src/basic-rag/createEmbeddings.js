import ollama from "ollama";

export async function createEmbeddings(chunks) {
    const response = await ollama.embed({
        model: "nomic-embed-text",
        input: chunks,
    });

    return response.embeddings;
}

