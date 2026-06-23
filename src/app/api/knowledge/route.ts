import { parseDocument } from '@/lib/parser';
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const KB_DIR = path.join(process.cwd(), 'data/knowledge');

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const text = await parseDocument(buffer, file.type);

    // Ensure KB directory exists
    await fs.mkdir(KB_DIR, { recursive: true });

    // Store the text content for RAG
    const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}.txt`;
    await fs.writeFile(path.join(KB_DIR, fileName), text);

    return NextResponse.json({ success: true, fileName });
  } catch (error: any) {
    console.error('KB Upload Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await fs.mkdir(KB_DIR, { recursive: true });
    const files = await fs.readdir(KB_DIR);
    return NextResponse.json(files);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
