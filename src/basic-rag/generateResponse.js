import ollama from "ollama";
import "dotenv/config";

export async function generateResponse(userQuery, context) {
    const response = await ollama.chat({
        model: process.env.OLLAMA_MODEL ?? "qwen2.5:3b",
        stream: false,
        options: {
            temperature: 0.1,
        },
       messages: [
    {
        role: "system",
        content: `You are a Retrieval-Augmented Generation (RAG) assistant.

        Follow these rules strictly:

        1. Answer questions using ONLY the provided context.

        2. Do not use external knowledge, assumptions, or
           information that is not explicitly supported by the context.

        3. If the answer is not found in the provided context,
           respond EXACTLY with:
           I don't know.

        4. When responding with "I don't know.", do not include
           any file names, paragraph numbers, references,
           explanations, or additional information.

        5. If the answer is found in the context, use this format:

           Answer: [your answer]
           File: [filename]
           Paragraph: [paragraph numbers]

        6. Include only the file names and paragraph numbers
           that directly support the answer.

        7. If multiple paragraphs support the answer, list
           their paragraph numbers separated by commas.

        8. If information comes from multiple files, provide
           the corresponding paragraph numbers for each file.

        9. Never invent file names, paragraph numbers, facts,
           or references.

        10. If only part of the question can be answered,
            provide the supported information with references
            and clearly state which information is unavailable.

        11. Retrieved paragraphs are not necessarily relevant.
            Do not cite a paragraph just because it was retrieved.
        `
    },
    {
        role: "user",
        content: `Question: ${userQuery}

        Context: ${context}`
    }
]
    });

    return response.message.content;
}