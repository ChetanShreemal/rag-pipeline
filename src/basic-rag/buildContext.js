export function buildContext (chunks){
    return chunks
    .map((chunk,index)=>{
        const {text, filepath, paragraph} = chunk.payload
        return `File: ${filepath} - Paragraph ${paragraph} - '${text}'`}).join("\n\n",)
}