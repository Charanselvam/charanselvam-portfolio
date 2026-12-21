import type { CaseStudy } from './types';

export const pdfRagChatbot: CaseStudy = {
  state: 'approved',
  problem:
    'Many documents cannot be uploaded to a hosted AI service: internal handbooks, specifications, research notes. People still need to ask questions of them, and they need to trust the answers. The goal was a chatbot over your own PDFs and text files that runs entirely on a local machine, never sends a document anywhere, and says so when it does not know instead of making something up. It is a small personal project, built to get the fundamentals of retrieval-augmented generation right.',
  constraints: [
    'Fully local and private: no API keys, no cloud calls, and no document ever leaves the machine.',
    'Runs on an ordinary workstation: the stated minimum is 8 GB of RAM, with more recommended for a smoother experience.',
    'No paid services.',
    'Answers must come from the supplied documents only. If the answer is not in them, the bot has to say that.',
    'Re-indexing everything on every run would be too slow, so the index has to persist.',
  ],
  approach: [
    'Load PDF and text files from a documents folder and split them into overlapping chunks of about 800 characters with a 200-character overlap.',
    'Embed each chunk with a small, fast sentence-embedding model that runs locally, and store the vectors in a persistent Chroma database that is rebuilt only when the documents change.',
    'On each question, retrieve the top few most relevant chunks (four by default).',
    'Pass those chunks, and only those, to a local Llama 3 model served by Ollama, with a prompt that restricts it to the supplied context and tells it to answer "I cannot find this information" when the context does not cover the question.',
    'Show which files an answer came from, and keep chunk size, overlap, retrieval count and both model names as plain settings that can be tuned or swapped.',
  ],
  keyDecisions: [
    {
      decision: 'Everything local: local embeddings and a local model',
      rationale:
        'For private documents the safest design is one where nothing can leak because nothing leaves. The cost is honest: it needs reasonable hardware and is slower and less capable than a large hosted model.',
    },
    {
      decision: 'Context-only answers with an explicit "I cannot find this" fallback',
      rationale:
        'In a document assistant, a confident wrong answer is worse than no answer. Grounding every response in retrieved text, and refusing when the text does not cover it, makes the output something a person can rely on.',
    },
    {
      decision: 'Persist the vector store and rebuild only on change',
      rationale:
        'Embedding a document set takes real time. Doing it once and reusing the index makes every later question fast and the tool pleasant to use.',
    },
    {
      decision: 'Make retrieval settings explicit and tunable',
      rationale:
        'Chunk size, overlap and the number of chunks retrieved shape answer quality as much as the model does. Keeping them visible lets the system be tuned for a document set without redesign.',
    },
    {
      decision: 'Keep the model swappable',
      rationale:
        'Any Ollama model can be used: a quantised one for speed, or a larger one where there is memory for quality. Choosing the model is a setting, not a rewrite.',
    },
  ],
  outcomes: [
    { metric: '0', label: 'external API keys or cloud calls required; documents never leave the machine (by design)' },
  ],
  architectureNotes:
    'Documents are chunked and embedded locally into a persistent vector store. A question retrieves the most relevant chunks, which are handed to a local language model under a prompt that confines it to that context. The answer comes back with the source files it drew from, or a plain statement that the information was not found.',
  learnings: [
    'Grounding is a product decision, not just a technical one. "I cannot find this" is a feature.',
    'Retrieval settings matter as much as the model. Chunking and retrieval count decide whether the right text reaches it at all.',
    'Privacy as a hard constraint shapes the whole stack, and the price is hardware and speed. Know that trade-off going in.',
    'Persist expensive work. Build the index once and rebuild only when the inputs change.',
    'Keep the scope honest: this is a focused personal tool, not a multi-user product.',
  ],
  diagram: {
    nodes: [
      { id: 'docs', label: 'PDF + text files' },
      { id: 'chunk', label: 'Chunk + embed' },
      { id: 'store', label: 'Chroma store' },
      { id: 'retrieve', label: 'Retrieve top-k' },
      { id: 'llm', label: 'Local LLM' },
      { id: 'answer', label: 'Grounded answer' },
    ],
    edges: [
      { from: 'docs', to: 'chunk' },
      { from: 'chunk', to: 'store' },
      { from: 'store', to: 'retrieve' },
      { from: 'retrieve', to: 'llm' },
      { from: 'llm', to: 'answer' },
    ],
  },
  todos: [
    'TODO(charan): Your card marks this project "live in production" and the chat context lists it under "AI Work Shipped to Production", but the README describes a local personal tool. The page says it is a small personal project. Do you want the card status and the chat wording changed to match?',
    'TODO(charan): The chat context says "2024–2025" and "runs on an RTX 4060 GPU". The repo was created in November 2025 and the README says nothing about a GPU. I left both out of the page. Which dates and hardware are right?',
    'TODO(charan): The repo description mentions a Streamlit app (app.py) but the README only documents the terminal script. I described the terminal flow only. Is the web UI part of the story?',
    'TODO(charan): Do you want any evidence of answer quality (a test set, example questions and results)? None is claimed.',
  ],
};
