1. Setup the qdrant account
2. Create a Cluster
3. Setup project - empty repo
4. npm init
5. Create .env file and paste the QDRANT_API_KEY & QDRANT_HOST file here
6. git init and added gitignore file
7. npm install npm install @qdrant/js-client-rest 
8. Connect to qdrant cloud
9. npm i -D @types/node
10. Create tsconfig file add node 
11. Create a collection which name is items
12. building points array out of data
13. Upsert points to the collection
14. npm install dotenv and import dotenv from "dotenv/config" in indexin.ts 
15. run the code you should see collections getting updated

## Ollama embeddings

The `src/basic-rag` embedding helper uses Ollama's `nomic-embed-text` model locally; it does not need an OpenAI API key. Install and start Ollama for Windows, then open a new PowerShell window and run:

```powershell
ollama pull nomic-embed-text
```

If PowerShell says `ollama` is not recognized, restart the terminal after installation. If it still fails, verify that Ollama is installed and that its installation folder is on your Windows `PATH`. The Ollama service must be running when the JavaScript code requests embeddings.

This model returns 768-dimensional vectors. Any Qdrant collection used for these embeddings must be configured for 768 dimensions and reindexed with the same model; vectors created with OpenAI or another embedding model are not interchangeable.

## Ollama response generation

Pull the chat model used by `generateResponse.js`:

```powershell
ollama pull qwen2.5:3b
```

To use a different installed Ollama chat model, set `OLLAMA_MODEL` in `.env`, for example:

```dotenv
OLLAMA_MODEL=llama3.2:3b
```