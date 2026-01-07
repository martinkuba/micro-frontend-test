import React, { useState } from 'react';

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '800px',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#1a1a2e',
    marginBottom: '1rem',
  },
  subtitle: {
    color: '#666',
    marginBottom: '2rem',
    lineHeight: 1.6,
  },
  card: {
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1rem',
    border: '1px solid #e9ecef',
  },
  cardTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#333',
    marginBottom: '0.5rem',
  },
  cardText: {
    color: '#666',
    lineHeight: 1.5,
  },
  button: {
    backgroundColor: '#4a90d9',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    cursor: 'pointer',
    marginTop: '1rem',
  },
  counter: {
    marginTop: '1rem',
    padding: '1rem',
    backgroundColor: '#e8f4fd',
    borderRadius: '6px',
    color: '#1a5a96',
  },
};

export default function MainContent() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Main Content Area</h2>
      <p style={styles.subtitle}>
        This component is loaded from the <strong>main-content</strong> micro frontend 
        via Module Federation. It runs independently but shares React with the shell.
      </p>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Interactive Demo</h3>
        <p style={styles.cardText}>
          Click the button below to demonstrate that this micro frontend has its own state management.
        </p>
        <button 
          style={styles.button}
          onClick={() => setCount(c => c + 1)}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#3a7fc8'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4a90d9'}
        >
          Click me!
        </button>
        <div style={styles.counter}>
          Button clicked: <strong>{count}</strong> times
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>About This Setup</h3>
        <p style={styles.cardText}>
          This micro frontend architecture uses Webpack Module Federation to dynamically 
          load remote components at runtime. Each micro frontend is built as a separate 
          bundle but shares common dependencies like React to avoid duplication.
        </p>
      </div>
    </div>
  );
}

