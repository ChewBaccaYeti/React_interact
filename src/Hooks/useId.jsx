import React, { useId } from 'react';
import PropTypes from 'prop-types';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart LR
    A[useId] --> B[Unique ID: r3]
    B --> C[label htmlFor equals r3]
    B --> D[input id equals r3]
    C <-->|Connected!| D`;

// Уникальный ID для связи label и input — без хардкода строк
function FormField({ label, type = 'text' }) {
  const id = useId();

  return (
    <div style={{ marginBottom: '8px' }}>
      <label htmlFor={id}>{label}: </label>
      <input id={id} type={type} />
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
};

// Несколько полей в одном компоненте — каждый useId даёт отдельный ID
function AccessibleForm() {
  const firstNameId = useId();
  const lastNameId = useId();
  const emailId = useId();

  return (
    <form>
      <h2>Accessible Form</h2>
      <div>
        <label htmlFor={firstNameId}>First name: </label>
        <input id={firstNameId} type="text" placeholder="John" />
      </div>
      <div>
        <label htmlFor={lastNameId}>Last name: </label>
        <input id={lastNameId} type="text" placeholder="Doe" />
      </div>
      <div>
        <label htmlFor={emailId}>Email: </label>
        <input id={emailId} type="email" placeholder="john@example.com" />
      </div>
    </form>
  );
}

// Один useId для нескольких aria-атрибутов через суффиксы
function PasswordField() {
  const id = useId();

  return (
    <div>
      <h2>aria-describedby Example</h2>
      <label htmlFor={`${id}-input`}>Password: </label>
      <input
        id={`${id}-input`}
        type="password"
        aria-describedby={`${id}-hint`}
      />
      <p id={`${id}-hint`} style={{ fontSize: '12px', color: '#666' }}>
        Must be at least 8 characters.
      </p>
    </div>
  );
}

export default function UseIdExample() {
  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useId</h1>
      <FormField label="Username" />
      <FormField label="Age" type="number" />
      <AccessibleForm />
      <PasswordField />
    </div>
  );
}

/*
useId генерирует стабильный уникальный ID, который одинаков на сервере и клиенте.
Используй для атрибутов доступности: htmlFor/id, aria-describedby, aria-labelledby.
Не используй для ключей в списках — для этого есть данные или uuid.
Один useId можно расширить суффиксами: `${id}-label`, `${id}-input`.
*/
