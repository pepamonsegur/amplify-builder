import styles from './Layout.module.css';
import { ReactNode } from 'react';

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
    
      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© 2025 Festival. All rights reserved.</p>
      </footer>
    </div>
  );
}
