import React, { Component } from 'react';
import AddContactForm from './AddContactForm/AddContactForm';
import ContactList from './ContactList/ContactList';
import PhonebookFilter from './Filter/PhonebookFilter';
import PopUp from './PopUp/PopUp';

// Оркестратор телефонной книги. Хранит состояние, пробрасывает колбеки в детей.
// Логика презентации вынесена в AddContactForm / ContactList / PhonebookFilter.

const STORAGE_KEY = 'contacts';

export class Phonebook extends Component {
  state = {
    contacts: [],
    name: '',
    phoneNumber: '',
    filterName: '',
    isDuplicateAlertVisible: false,
  };

  componentDidMount() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) this.setState({ contacts: JSON.parse(saved) });
  }

  handleNameChange = e => this.setState({ name: e.target.value });
  handlePhoneChange = e => this.setState({ phoneNumber: e.target.value });
  handleFilterChange = e => this.setState({ filterName: e.target.value });
  closeDuplicateAlert = () => this.setState({ isDuplicateAlertVisible: false });

  addContact = () => {
    const { name, phoneNumber, contacts } = this.state;
    if (!name || !phoneNumber) return;

    const duplicate = contacts.some(
      c =>
        c.name.toLowerCase() === name.toLowerCase() ||
        c.phoneNumber === phoneNumber
    );
    if (duplicate) {
      this.setState({ isDuplicateAlertVisible: true });
      return;
    }

    const updated = [...contacts, { name, phoneNumber }];
    this.setState({ contacts: updated, name: '', phoneNumber: '' });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  removeContact = index => {
    const updated = this.state.contacts.filter((_, i) => i !== index);
    this.setState({ contacts: updated });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  render() {
    const { contacts, name, phoneNumber, filterName, isDuplicateAlertVisible } =
      this.state;

    return (
      <>
        <AddContactForm
          name={name}
          phoneNumber={phoneNumber}
          onNameChange={this.handleNameChange}
          onPhoneChange={this.handlePhoneChange}
          onAdd={this.addContact}
        />
        <ContactList contacts={contacts} onRemove={this.removeContact} />
        <PhonebookFilter
          filterName={filterName}
          handleFilterChange={this.handleFilterChange}
          contacts={contacts}
        />
        {isDuplicateAlertVisible && (
          <PopUp
            message="This contact already exists. Lebowski was here."
            onClose={this.closeDuplicateAlert}
          />
        )}
      </>
    );
  }
}

export default Phonebook;
