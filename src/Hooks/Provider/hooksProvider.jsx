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

import UseTransition from '../useTransition';
import UseState from '../useState';
import UseRef from '../useRef';
import UseReducer from '../useReducer';
import UseMemo from '../useMemo';
import UseLayoutEffect from '../useLayoutEffect';
import UseImperativeHandle from '../useImperativeHandle';
import UseId from '../useId';
import UseEffect from '../useEffect';
import UseDeferredValue from '../useDeferredValue';
import UseContext from '../useContext';
import UseCallback from '../useCallback';
import UseDebugValue from '../useDebugValue';
import UseSyncExternalStore from '../useSyncExternalStore';
import UseCustomHooks from '../useCustomHooks';

export const HOOKS = [
    {
        id: '01',
        title: 'useState',
        desc: 'Stores local component state, triggers re-render on update',
        Component: UseState,
    },
    {
        id: '02',
        title: 'useEffect',
        desc: 'Runs side effects after render: fetch, subscriptions, DOM mutations',
        Component: UseEffect,
    },
    {
        id: '03',
        title: 'useCallback',
        desc: 'Memoizes function reference, stable across renders',
        Component: UseCallback,
    },
    {
        id: '04',
        title: 'useMemo',
        desc: 'Memoizes computed value, recalculates only when deps change',
        Component: UseMemo,
    },
    {
        id: '05',
        title: 'useRef',
        desc: 'Holds mutable value or DOM ref without causing re-render',
        Component: UseRef,
    },
    {
        id: '06',
        title: 'useReducer',
        desc: 'State machine pattern: dispatch actions, reducer returns next state',
        Component: UseReducer,
    },
    {
        id: '07',
        title: 'useContext',
        desc: 'Reads value from nearest Context.Provider up the tree',
        Component: UseContext,
    },
    {
        id: '08',
        title: 'useLayoutEffect',
        desc: 'Like useEffect but fires synchronously after DOM mutations',
        Component: UseLayoutEffect,
    },
    {
        id: '09',
        title: 'useImperativeHandle',
        desc: 'Customizes ref handle exposed to parent via forwardRef',
        Component: UseImperativeHandle,
    },
    {
        id: '10',
        title: 'useId',
        desc: 'Generates stable unique IDs, safe for SSR hydration',
        Component: UseId,
    },
    {
        id: '11',
        title: 'useDeferredValue',
        desc: 'Defers re-render of slow subtree, keeps UI responsive',
        Component: UseDeferredValue,
    },
    {
        id: '12',
        title: 'useTransition',
        desc: 'Marks state update as non-urgent, prevents blocking fast updates',
        Component: UseTransition,
    },
    {
        id: '13',
        title: 'useDebugValue',
        desc: 'Labels a custom hook in React DevTools; debug-only, no UI effect',
        Component: UseDebugValue,
    },
    {
        id: '14',
        title: 'useSyncExternalStore',
        desc: 'Subscribes to an external store (Redux, browser APIs) safely under concurrent render',
        Component: UseSyncExternalStore,
    },
    {
        id: '15',
        title: 'Custom Hooks',
        desc: 'Reusable stateful logic: useToggle, useLocalStorage, usePrevious, useDebounce, useMediaQuery',
        Component: UseCustomHooks,
    },
];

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

        item: {
            marginBottom: '8px',
            padding: '2px',
            margin: '2px',
        },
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
