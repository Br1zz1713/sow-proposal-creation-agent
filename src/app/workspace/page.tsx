import { useState } from 'react';
import WorkspaceLayout from '@/components/WorkspaceLayout';
import ProposalViewer from '@/components/ProposalViewer';
import KnowledgeBase from '@/components/KnowledgeBase';
import styles from './workspace.module.css';
import { ProposalData } from '@/lib/types';

export default function WorkspacePage() {
  const [input, setInput] = useState('');
  const [proposal, setProposal] = useState<ProposalData | null>(null);
  const [loading, setLoading] = useState(false);

  const generateProposal = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input }),
      });
      const data = await response.json();
      setProposal(data);
    } catch (error) {
      console.error('Failed to generate proposal:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <WorkspaceLayout>
      <div className={styles.workspaceGrid}>
        <div className={styles.mainContent}>
          {!proposal ? (
            <div className={styles.container}>
              <header className={styles.header}>
                <h1 className={styles.title}>Create New Proposal</h1>
                <p className={styles.subtitle}>Upload requirements or start from a blank slate.</p>
              </header>

              <section className={styles.inputSection}>
                <textarea 
                  className={styles.textarea} 
                  placeholder="Paste your requirements, RFP description, or meeting notes here..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                ></textarea>
                <div className={styles.actions}>
                  <button 
                    className={styles.generateBtn}
                    onClick={generateProposal}
                    disabled={loading}
                  >
                    {loading ? 'Analyzing & Thinking...' : 'Generate AI Proposal'}
                  </button>
                </div>
              </section>
            </div>
          ) : (
            <ProposalViewer data={proposal} />
          )}
        </div>
        
        <aside className={styles.kbSidebar}>
          <KnowledgeBase />
        </aside>
      </div>
    </WorkspaceLayout>
  );
}
