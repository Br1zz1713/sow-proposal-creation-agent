import fs from 'fs/promises';
import path from 'path';

const KB_DIR = path.join(process.cwd(), 'data/knowledge');

export async function getRelevantContext(query: string): Promise<string[]> {
  try {
    const files = await fs.readdir(KB_DIR);
    const contexts: string[] = [];
    
    // Simple mock keyword search for RAG-lite
    // In a real system, this would use vector embeddings
    for (const file of files) {
      const content = await fs.readFile(path.join(KB_DIR, file), 'utf-8');
      const keywords = query.toLowerCase().split(' ').filter(k => k.length > 3);
      
      const relevance = keywords.some(k => content.toLowerCase().includes(k));
      if (relevance) {
        contexts.push(content.substring(0, 1000)); // First 1000 chars as context
      }
    }
    
    return contexts;
  } catch (err) {
    return [];
  }
}
