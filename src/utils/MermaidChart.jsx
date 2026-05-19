import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

let uid = 0;
let mermaidInstance = null;

// Initialize once, reuse — avoids race condition when many charts mount simultaneously
const getMermaid = () => {
  if (mermaidInstance) return Promise.resolve(mermaidInstance);
  return import('mermaid').then(({ default: m }) => {
    m.initialize({ startOnLoad: false, theme: 'dark' });
    mermaidInstance = m;
    return m;
  });
};

export default function MermaidChart({ chart }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const id = `mmd${++uid}`;
    let cancelled = false;

    getMermaid()
      .then(m => m.render(id, chart))
      .then(({ svg }) => {
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
        }
      })
      .catch(err => console.error('Mermaid render error:', err));

    return () => {
      cancelled = true;
    };
  }, [chart]);

  return (
    <div
      ref={ref}
      style={{ fontSize: '12px', overflowX: 'auto', marginBottom: '16px' }}
    />
  );
}

MermaidChart.propTypes = {
  chart: PropTypes.string.isRequired,
};
