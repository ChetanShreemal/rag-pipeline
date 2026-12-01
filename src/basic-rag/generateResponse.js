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
                content: `You are a helpful assistant that answers
                questions based on the provided context.
                If the answer is not in the context, respond
                with "I don't know."
                Always give information about the file and if
                the information is found in multiple paragraphs
                give references to the paragraph numbers.

                Format your answer as follows:
                "Answer: [your answer]. File: [filename]. Paragraph: [paragraph number]."

                If the information is found in multiple paragraphs,
                list all paragraph numbers separated by commas.
                If the information is not found, respond with
                "I don't know."
                Always include the file name and the
                paragraph number where the information was found.`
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