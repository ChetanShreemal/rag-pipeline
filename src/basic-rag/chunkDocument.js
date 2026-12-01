export function chunkDocument(text) {
    const chunks = text
        .split(/\r?\n(?:[ \t]*\r?\n)+/)
        .map((chunk) => chunk.trim())
        .filter((chunk) => chunk.length > 0);

    console.log(chunks);
    return chunks;
}