import React, { Suspense } from 'react';

// Lazy load the remote components via Module Federation
const MainContent = React.lazy(() => import('mainContent/MainContent'));
const Sidebar = React.lazy(() => import('sidebar/Sidebar'));

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  header: {
    backgroundColor: '#1a1a2e',
    color: '#eee',
    padding: '1rem 2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  headerTitle: {
    fontSize: '1.5rem',
    fontWeight: 600,
  },
  main: {
    display: 'flex',
    flex: 1,
  },
  content: {
    flex: 1,
    padding: '2rem',
    backgroundColor: '#fff',
  },
  sidebar: {
    width: '280px',
    backgroundColor: '#f8f9fa',
    borderLeft: '1px solid #e9ecef',
    padding: '1.5rem',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    color: '#666',
  },
  error: {
    padding: '1rem',
    backgroundColor: '#fee',
    border: '1px solid #fcc',
    borderRadius: '4px',
    color: '#c00',
  },
};

function LoadingFallback({ name }: { name: string }) {
  return <div style={styles.loading}>Loading {name}...</div>;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; name: string },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode; name: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.error}>
          <strong>Failed to load {this.props.name}</strong>
          <p>{this.state.error?.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Micro Frontend Shell</h1>
      </header>
      
      <main style={styles.main}>
        <section style={styles.content}>
          <ErrorBoundary name="Main Content">
            <Suspense fallback={<LoadingFallback name="Main Content" />}>
              <MainContent />
            </Suspense>
          </ErrorBoundary>
        </section>
        
        <aside style={styles.sidebar}>
          <ErrorBoundary name="Sidebar">
            <Suspense fallback={<LoadingFallback name="Sidebar" />}>
              <Sidebar />
            </Suspense>
          </ErrorBoundary>
        </aside>
      </main>
    </div>
  );
}

