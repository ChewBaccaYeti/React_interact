import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';
import { MdCatchingPokemon } from 'react-icons/md';

// Форма ввода имени покемона. Валидация минимальная: непустая строка после trim.
// toast показывает ошибку, чтобы пользователь увидел причину отказа.

export default class PokemonForm extends Component {
  state = { pokemonName: '' };

  handleChange = e => {
    this.setState({ pokemonName: e.currentTarget.value.toLowerCase() });
  };

  handleSubmit = e => {
    e.preventDefault();
    const { pokemonName } = this.state;
    if (pokemonName.trim() === '') {
      toast.warn('Please, enter pokemon name.', { theme: 'dark' });
      return;
    }
    this.props.onSubmit(pokemonName);
    this.setState({ pokemonName: '' });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} style={{ marginBottom: 16 }}>
        <input
          type="text"
          name="pokemonName"
          value={this.state.pokemonName}
          onChange={this.handleChange}
          placeholder="pikachu, charmander..."
          style={{ marginRight: 8, padding: '6px 10px' }}
        />
        <button type="submit">
          <MdCatchingPokemon
            style={{ marginRight: 6, verticalAlign: 'middle' }}
          />
          Find Pokemon
        </button>
      </form>
    );
  }
}

PokemonForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};
