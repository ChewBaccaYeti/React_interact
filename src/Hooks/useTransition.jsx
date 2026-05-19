import React, { useState, useTransition } from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart LR
    A[User types] --> B[Input updates NOW]
    A --> C[startTransition wraps slow work]
    C --> D[List filters later]
    B --> E[Screen stays fast]
    D --> F[List catches up]`;

// 5000 элементов — достаточно, чтобы задержку было видно
const ALL_ITEMS = Array.from({ length: 5000 }, (_, i) => `Item ${i + 1}`);

function UseTransition() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState(ALL_ITEMS);
  // isPending — true пока несрочный рендер ещё не завершён
  const [isPending, startTransition] = useTransition();

  const handleSearch = e => {
    const value = e.target.value;
    // Срочно: обновить инпут сразу
    setSearchTerm(value);
    // Несрочно: фильтрация 5000 элементов может подождать
    startTransition(() => {
      const filtered = ALL_ITEMS.filter(item =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredData(filtered);
    });
  };

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useTransition</h1>
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Filter 5000 items..."
      />
      {isPending ? (
        <p style={{ color: '#aaa' }}>Filtering...</p>
      ) : (
        <p>{filteredData.length} results</p>
      )}
      <ul style={{ maxHeight: '150px', overflowY: 'auto' }}>
        {filteredData.slice(0, 50).map(item => (
          <li key={item}>{item}</li>
        ))}
        {filteredData.length > 50 && (
          <li style={{ color: '#888' }}>
            …and {filteredData.length - 50} more
          </li>
        )}
      </ul>
    </div>
  );
}

export default UseTransition;

/*
useTransition маркирует обновление как несрочное.
React сначала обрабатывает срочные изменения (ввод текста),
потом несрочные (фильтрация большого списка).
isPending показывает, когда несрочный рендер ещё идёт.
Без useTransition: при каждом нажатии клавиши интерфейс подвисает на фильтрацию.
С useTransition: инпут отзывчив, список обновляется чуть позже.
*/
