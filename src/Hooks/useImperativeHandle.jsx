import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useState,
} from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart TD
    A[Parent has ref] --> B[Remote control]
    B --> C[focus]
    B --> D[clear]
    B --> E[getValue]
    F[FancyInput internals] -.->|hidden from parent| A`;

// forwardRef + useImperativeHandle открывает родителю только нужные методы
const FancyInput = forwardRef(function FancyInput(props, ref) {
  const inputRef = useRef(null);
  const [value, setValue] = useState('');

  // Родитель видит только эти методы — прямой доступ к DOM скрыт
  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current.focus();
    },
    clear() {
      setValue('');
      inputRef.current.focus();
    },
    getValue() {
      return value;
    },
  }));

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={e => setValue(e.target.value)}
      placeholder="Controlled via ref"
      style={{ padding: '4px 8px' }}
    />
  );
});

// Родительский компонент управляет дочерним через ограниченный ref-интерфейс
function Parent() {
  const inputRef = useRef(null);
  const [log, setLog] = useState('');

  const handleFocus = () => {
    inputRef.current.focus();
    setLog('Called: focus()');
  };

  const handleClear = () => {
    inputRef.current.clear();
    setLog('Called: clear()');
  };

  const handleRead = () => {
    const val = inputRef.current.getValue();
    setLog(`Called: getValue() → "${val}"`);
  };

  return (
    <div>
      <h2>FancyInput controlled by parent</h2>
      <FancyInput ref={inputRef} />
      <div style={{ marginTop: '8px' }}>
        <button onClick={handleFocus}>Focus</button>
        <button onClick={handleClear}>Clear</button>
        <button onClick={handleRead}>Read value</button>
      </div>
      {log && <p style={{ fontFamily: 'monospace' }}>{log}</p>}
    </div>
  );
}

export default function UseImperativeHandleExample() {
  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useImperativeHandle</h1>
      <Parent />
    </div>
  );
}

/*
useImperativeHandle используется вместе с forwardRef.
Позволяет явно указать, какие методы родитель получит через ref дочернего компонента.
Вместо полного доступа к DOM-элементу родитель видит только то, что ты разрешил.
Это инкапсуляция — скрываешь внутреннюю реализацию, открываешь только нужный интерфейс.
*/
