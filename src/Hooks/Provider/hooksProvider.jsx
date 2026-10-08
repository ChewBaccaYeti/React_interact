import React from 'react';
import {
  TabContent,
  TabDes,
  TabHeader,
  TabImageContainer,
  TabItem,
  TabList,
  TabsProvider,
} from './Tabs';
import HOOKS from '../registry';

const styles = {
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 360px',
    gap: '24px',
    height: '100%',
    alignItems: 'start',
  },
  content: {
    overflowY: 'auto',
    maxHeight: '100vh',
    padding: '24px',
    background: 'var(--bg-surface)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
  },
  hookHeader: {
    marginBottom: '4px',
    fontSize: '40px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.5px',
  },
  hookDesc: {
    marginBottom: '20px',
    fontSize: '20px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    border: '1px solid var(--border)',
    padding: '12px',
    borderRadius: 'var(--radius-md)',
    background: 'var(--bg-elevated)',
  },
  divider: {
    margin: '20px 0',
    border: 'none',
    borderTop: '1px solid var(--border)',
  },
  demoBlock: {
    padding: '20px',
    background: 'var(--bg-elevated)',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
  },
  demoLabel: {
    marginBottom: '12px',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '1px',
    color: 'var(--accent-light)',
    textTransform: 'uppercase',
  },
  list: {
    overflowY: 'auto',
    maxHeight: '100vh',
    item: { marginBottom: '8px', padding: '2px', margin: '2px' },
  },
};

export default function HooksProvider() {
  return (
    <TabsProvider defaultValue="01">
      <div style={styles.layout}>
        <TabImageContainer style={styles.content}>
          {HOOKS.map(({ id, title, desc, Component }) => (
            <TabContent key={id} value={id}>
              <h2 style={styles.hookHeader}>{title}</h2>
              <p style={styles.hookDesc}>{desc}</p>
              <hr style={styles.divider} />
              <div style={styles.demoBlock}>
                <div style={styles.demoLabel}>Demo</div>
                <Component />
              </div>
            </TabContent>
          ))}
        </TabImageContainer>
        <TabList style={styles.list}>
          {HOOKS.map(({ id, title, desc }) => (
            <TabItem style={styles.list.item} key={id} value={id}>
              <TabHeader value={id}>
                <p className="dark:text-white text-black text-sm font-medium">
                  {title}
                </p>
              </TabHeader>
              <TabDes value={id}>{desc}</TabDes>
            </TabItem>
          ))}
        </TabList>
      </div>
    </TabsProvider>
  );
}
