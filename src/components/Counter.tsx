import { useState } from 'preact/hooks';

const styles = {
  counter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    marginTop: '1rem',
  },
  button: {
    width: '40px',
    height: '40px',
    border: 'none',
    borderRadius: '8px',
    background: '#6366f1',
    color: 'white',
    fontSize: '1.25rem',
    cursor: 'pointer',
  },
  count: {
    fontSize: '1.5rem',
    fontWeight: 600,
    minWidth: '3rem',
    textAlign: 'center' as const,
  },
};

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.counter}>
      <button style={styles.button} onClick={() => setCount(count - 1)} aria-label="Decrement">
        -
      </button>
      <span style={styles.count}>{count}</span>
      <button style={styles.button} onClick={() => setCount(count + 1)} aria-label="Increment">
        +
      </button>
    </div>
  );
}
