import React from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart LR
    A[User action] --> B[dispatch action]
    B --> C{action.type?}
    C -->|ADD_TODO| D[append to list]
    C -->|TOGGLE| E[flip done flag]
    C -->|REMOVE| F[filter out item]
    D --> G[new state]
    E --> G
    F --> G`;

// Определяем вне компонента — не пересоздаётся при каждом рендере
const initialState = { todos: [], input: '' };

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INPUT':
      return { ...state, input: action.payload };
    case 'ADD_TODO':
      if (!state.input.trim()) return state;
      return {
        todos: [
          ...state.todos,
          { id: Date.now(), text: state.input.trim(), done: false },
        ],
        input: '',
      };
    case 'TOGGLE':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.id ? { ...t, done: !t.done } : t
        ),
      };
    case 'REMOVE':
      return { ...state, todos: state.todos.filter(t => t.id !== action.id) };
    default:
      return state;
  }
}

export default function UseReducer() {
  const [state, dispatch] = React.useReducer(reducer, initialState);

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useReducer</h1>
      <div>
        <input
          value={state.input}
          onChange={e =>
            dispatch({ type: 'SET_INPUT', payload: e.target.value })
          }
          onKeyDown={e => e.key === 'Enter' && dispatch({ type: 'ADD_TODO' })}
          placeholder="Add a todo..."
        />
        <button onClick={() => dispatch({ type: 'ADD_TODO' })}>Add</button>
      </div>
      <ul>
        {state.todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => dispatch({ type: 'TOGGLE', id: todo.id })}
              style={{
                textDecoration: todo.done ? 'line-through' : 'none',
                cursor: 'pointer',
                marginRight: '8px',
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: 'REMOVE', id: todo.id })}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      {state.todos.length > 0 && (
        <p>
          {state.todos.filter(t => t.done).length}/{state.todos.length} done
        </p>
      )}
    </div>
  );
}

/*
useReducer — альтернатива useState для состояний с несколькими полями и действиями.
Все изменения описаны в одном редюсере — читаемо, предсказуемо, легко расширять.
initialState и reducer определены вне компонента — не пересоздаются при каждом рендере.
*/
