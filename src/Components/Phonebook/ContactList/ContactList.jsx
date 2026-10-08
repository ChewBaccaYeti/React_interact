import React from 'react';
import PropTypes from 'prop-types';
import ContactItem from './ContactItem/ContactItem';

// Список контактов. Ответственность: пройтись по массиву и отрендерить ContactItem.
// key={index} оставлен сознательно — список статический, без переупорядочивания.

const ContactList = ({ contacts, onRemove }) => (
  <ul>
    {contacts.map((contact, index) => (
      <ContactItem
        key={index}
        name={contact.name}
        phoneNumber={contact.phoneNumber}
        onRemove={() => onRemove(index)}
      />
    ))}
  </ul>
);

ContactList.propTypes = {
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      phoneNumber: PropTypes.string.isRequired,
    })
  ).isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default ContactList;
