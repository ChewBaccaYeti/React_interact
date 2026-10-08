import React, { Component } from 'react';
import PropTypes from 'prop-types';
import pokemonAPI from './pokemon-api';
import PokemonDataView from './PokemonDataView';
import PendingView from './PendingView';
import ErrorView from './ErrorView';

// Паттерн "state machine" для асинхронной загрузки:
// status: 'idle' | 'pending' | 'resolved' | 'rejected'.
// Вместо связки (isLoading, data, error) — один дискретный статус,
// от которого напрямую зависит, какую view рендерим.

export default class PokemonInfo extends Component {
  state = { pokemon: null, error: null, status: 'idle' };

  componentDidUpdate(prevProps) {
    const prev = prevProps.pokemonName;
    const next = this.props.pokemonName;

    if (prev !== next && next) {
      this.setState({ status: 'pending' });
      pokemonAPI
        .fetchPokemon(next)
        .then(pokemon => this.setState({ pokemon, status: 'resolved' }))
        .catch(error => this.setState({ error, status: 'rejected' }));
    }
  }

  render() {
    const { pokemon, error, status } = this.state;
    const { pokemonName } = this.props;

    if (status === 'idle') return <p>Enter pokemon name above.</p>;
    if (status === 'pending') return <PendingView pokemonName={pokemonName} />;
    if (status === 'rejected') return <ErrorView message={error.message} />;
    if (status === 'resolved') return <PokemonDataView pokemon={pokemon} />;
    return null;
  }
}

PokemonInfo.propTypes = {
  pokemonName: PropTypes.string.isRequired,
};
