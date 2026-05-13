import React, { useState, useTransition } from 'react';

function UseTransition() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState([]);
    const [isPending, startTransition] = useTransition();
// isPending — логическое значение, которое указывает, происходит ли переход в данный момент.
// startTransition — функция, которая оборачивает долгие или ресурсоемкие обновления.
    const data = ['apple', 'banana', 'orange', 'pear', 'peach', 'grape'];

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
/* 
startTransition оборачивает фильтрацию данных, чтобы она была помечена как несрочная операция. 
Это гарантирует, что React не блокирует интерфейс во время выполнения фильтрации.
*/
        startTransition(() => {
            const filtered = data.filter(item => item.includes(e.target.value));
            setFilteredData(filtered);
        })
    }

    return (
        <div>
            <input type="text" value={searchTerm} onChange={handleSearch} placeholder="Search fruits" />
            {isPending && <p>Loading...</p>}
            <ul>
            {filteredData.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
            </ul>
        </div>
    );
}

export default UseTransition;

/*
useTransition - это хук для управления несрочными (non-urgent) обновлениями состояния, 
    если есть долгие или ресурсоемкие обновления, 
    и ты хочешь, чтобы интерфейс оставался отзывчивым во время этих обновлений. 
Это особенно полезно в таких сценариях, как:
- Фильтрация большого списка данных.
- Рендеринг сложных графиков или таблиц.
- Обработка медленных анимаций.

- Он не блокирует основной рендеринг и позволяет выполнять тяжелые операции параллельно.
- isPending может быть использован для индикации прогресса выполнения несрочной операции.
*/