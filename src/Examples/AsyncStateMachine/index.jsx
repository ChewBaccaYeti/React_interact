import React, { Component } from 'react';
import PokemonForm from './PokemonForm';
import PokemonInfo from './PokemonInfo';

// Корневой компонент демо: держит текущее имя, передаёт в PokemonInfo.
// PokemonInfo реагирует на смену prop и запускает fetch через свою state machine.

export default class AsyncStateMachine extends Component {
  state = { pokemonName: '' };

  handleFormSubmit = pokemonName => this.setState({ pokemonName });

  render() {
    return (
      <section>
        <h2>Async state machine</h2>
        <p>Status: idle / pending / resolved / rejected — один из четырёх.</p>
        <PokemonForm onSubmit={this.handleFormSubmit} />
        <PokemonInfo pokemonName={this.state.pokemonName} />
      </section>
    );
  }
}
