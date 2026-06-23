import styles from './Workspace.module.css';
import { PlusCircle, Clock, FileText, Database, Settings, LogOut } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/constants';
import { clsx } from 'clsx';

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.workspace}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>TC</div>
          <span className={styles.logoText}>SOW Agent</span>
        </div>
        
        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} className={styles.navItem}>
              <span className={styles.iconWrapper}>
                {item.id === 'new' && <PlusCircle size={20} />}
                {item.id === 'recent' && <Clock size={20} />}
                {item.id === 'templates' && <FileText size={20} />}
                {item.id === 'knowledge' && <Database size={20} />}
                {item.id === 'settings' && <Settings size={20} />}
              </span>
              <span className={styles.label}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className={styles.footer}>
          <button className={styles.navItem}>
            <LogOut size={20} />
            <span className={styles.label}>Log Out</span>
          </button>
        </div>
      </aside>
      
      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}
