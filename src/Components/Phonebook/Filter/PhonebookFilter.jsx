import React from 'react';
import PropTypes from 'prop-types';

// Фильтр по имени: контролируемый инпут + отфильтрованный список.
// Фильтрация тут же в компоненте — он самостоятелен относительно родителя.

const PhonebookFilter = ({ filterName, handleFilterChange, contacts }) => {
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filterName.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        name="filterName"
        value={filterName}
        onChange={handleFilterChange}
        placeholder="Filter by Name"
      />
      <ul>
        {filteredContacts.map((contact, index) => (
          <li key={index}>
            {contact.name} - {contact.phoneNumber}
          </li>
        ))}
      </ul>
    </div>
  );
};

PhonebookFilter.propTypes = {
  filterName: PropTypes.string.isRequired,
  handleFilterChange: PropTypes.func.isRequired,
  contacts: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default PhonebookFilter;
