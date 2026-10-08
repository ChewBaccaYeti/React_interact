import React from 'react';
import PropTypes from 'prop-types';

// Один контакт + кнопка удаления. Dumb-компонент: рендерит пропсы,
// колбек на клике — всё.

const ContactItem = ({ name, phoneNumber, onRemove }) => (
  <li>
    {name} - {phoneNumber}
    <button onClick={onRemove}>Remove</button>
  </li>
);

ContactItem.propTypes = {
  name: PropTypes.string.isRequired,
  phoneNumber: PropTypes.string.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default ContactItem;
