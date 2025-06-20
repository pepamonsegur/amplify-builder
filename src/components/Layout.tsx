import './Layout.css';
import type { ReactNode } from 'react';

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <main className="main">
        {children}
      </main>
      <footer className="footer">
      </footer>
    </div>
  );
}
