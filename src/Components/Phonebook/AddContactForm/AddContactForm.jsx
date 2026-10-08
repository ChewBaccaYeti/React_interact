import React from 'react';
import PropTypes from 'prop-types';
import PhonebookField from '../Phonebook.styled';

// Форма ввода контакта. Контролируемые инпуты — значения из пропсов,
// изменения уходят в родителя через колбеки. Никакого собственного state.

const AddContactForm = ({
  name,
  phoneNumber,
  onNameChange,
  onPhoneChange,
  onAdd,
}) => (
  <PhonebookField>
    <input
      type="text"
      name="name"
      value={name}
      onChange={onNameChange}
      pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
      title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
      required
      placeholder="Name"
    />
    <input
      type="tel"
      name="phoneNumber"
      value={phoneNumber}
      onChange={onPhoneChange}
      pattern="[0-9]{10}"
      title="Phone number must be 10 digits"
      required
      placeholder="Phone Number"
    />
    <button onClick={onAdd}>Add Contact</button>
  </PhonebookField>
);

AddContactForm.propTypes = {
  name: PropTypes.string.isRequired,
  phoneNumber: PropTypes.string.isRequired,
  onNameChange: PropTypes.func.isRequired,
  onPhoneChange: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
};

export default AddContactForm;
