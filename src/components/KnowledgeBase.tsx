'use client';

import { useState, useEffect } from 'react';
import styles from './KnowledgeBase.module.css';
import { Upload, FileText, Trash2, Search } from 'lucide-react';

export default function KnowledgeBase() {
  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fetchFiles = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/knowledge');
      const data = await res.json();
      setFiles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch KB files:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      await fetch('/api/knowledge', {
        method: 'POST',
        body: formData,
      });
      fetchFiles();
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div className={styles.kb}>
      <header className={styles.header}>
        <h2>Knowledge Base</h2>
        <label className={styles.uploadBtn}>
          <Upload size={16} />
          {uploading ? 'Uploading...' : 'Upload Document'}
          <input type="file" hidden onChange={handleUpload} disabled={uploading} />
        </label>
      </header>

      <div className={styles.searchBar}>
        <Search size={18} />
        <input type="text" placeholder="Search knowledge base..." />
      </div>

      <div className={styles.fileList}>
        {loading ? (
          <p>Loading documents...</p>
        ) : files.length === 0 ? (
          <div className={styles.empty}>
            <p>No documents found.</p>
            <span>Upload successful proposals or SOWs to train the agent.</span>
          </div>
        ) : (
          files.map((file) => (
            <div key={file} className={styles.fileItem}>
              <FileText size={20} className={styles.fileIcon} />
              <div className={styles.fileInfo}>
                <span className={styles.fileName}>{file.split('_').slice(1).join('_')}</span>
                <span className={styles.fileMeta}>Successfully indexed</span>
              </div>
              <button className={styles.deleteBtn}><Trash2 size={16} /></button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
