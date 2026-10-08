import React from 'react';
import Primitive from './Primitive';
import ArrayList from './Array';
import ObjectView from './Object';
import FnDemo from './Function';

// Собирающая страница: передаёт разного типа пропсы — строку, объект, массив
// и функцию. Данные локальные, статические — демо чистое.

const demo = {
  message: 'Hello from the parent class component!',
  user: { name: 'John Doe', age: 28, email: 'john.doe@example.com' },
  items: ['Item 0', 'Item 1', 'Item 2'],
};

const handleClick = () => alert('Button clicked from the Props examples page!');

export default function PropsExamples() {
  return (
    <section>
      <h2>Props by type</h2>
      <Primitive message={demo.message} />
      <ObjectView user={demo.user} />
      <ArrayList items={demo.items} />
      <FnDemo onClick={handleClick} />
    </section>
  );
}
