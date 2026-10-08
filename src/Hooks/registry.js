import UseState from './useState';
import UseEffect from './useEffect';
import UseCallback from './useCallback';
import UseMemo from './useMemo';
import UseRef from './useRef';
import UseReducer from './useReducer';
import UseContext from './useContext';
import UseLayoutEffect from './useLayoutEffect';
import UseImperativeHandle from './useImperativeHandle';
import UseId from './useId';
import UseDeferredValue from './useDeferredValue';
import UseTransition from './useTransition';
import UseDebugValue from './useDebugValue';
import UseSyncExternalStore from './useSyncExternalStore';
import UseCustomHooks from './useCustomHooks';

// Единый реестр хуков-демо. Порядок = порядок вкладок в UI.
// Чтобы добавить демо: создать src/Hooks/use<Name>.jsx и дописать запись сюда.
const HOOKS = [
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

export default HOOKS;
