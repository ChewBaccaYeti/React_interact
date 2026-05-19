import React, { useEffect, useState } from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart TD
    A[Screen appears] --> B[useEffect runs]
    B --> C[Fetch data or start timer]
    C --> D{Screen goes away?}
    D -->|Yes| E[Cleanup runs]
    D -->|No| F[Wait for next render]`;

export default function UseEffect() {
  // Состояние для хранения данных
  const [users, setUsers] = useState([]);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    fetch('https://64f77a149d77540849539f7e.mockapi.io/random')
      .then(response => response.json())
      .then(users => setUsers(Array.isArray(users) ? users : [])) // Запись данных в состояние
      .catch(error => console.error('Error:', error)); // Обрабатываем ошибки
  }, []); // Empty array means this runs once after the initial render

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [setWindowSize]);

  useEffect(() => {
    document.title = `You clicked ${count} times.`;
  }, [count]);

  useEffect(() => {
    const handler = setTimeout(() => {
      // debounce foo
      if (input) {
        const result = users.filter(user =>
          user.name.includes(input.toLowerCase())
        );
        setFilteredUsers(result);
      } else {
        setFilteredUsers(Array.isArray(users) ? users : []);
      }
    }, 500);
    return () => clearTimeout(handler);
  }, [input, users]);

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useEffect</h1>
      <div>
        <h2>Window Size</h2>
        <p>Width: {windowSize.width}px</p>
        <p>Height: {windowSize.height}px</p>
      </div>
      <div>
        <p>You clicked {count} times</p>
        <button onClick={() => setCount(count + 1)}>Click me</button>
      </div>
      <div>
        <h1>User Search</h1>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Search users by name..."
        />
        <ul>
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <li key={user.id}>
                <strong>{user.name}</strong> ({user.job})
              </li>
            ))
          ) : (
            <li>No users found</li>
          )}
        </ul>
      </div>
    </div>
  );
}
