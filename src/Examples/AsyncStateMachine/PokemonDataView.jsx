import React from 'react';
import PropTypes from 'prop-types';

export default function PokemonDataView({ pokemon }) {
  const { sprites, name, stats } = pokemon;
  const artwork = sprites?.other?.['official-artwork']?.front_default;

  return (
    <div>
      {artwork && <img src={artwork} width="240" height="240" alt={name} />}
      <h3 style={{ textTransform: 'capitalize' }}>{name}</h3>
      <ul>
        {stats.map(entry => (
          <li key={entry.stat.name}>
            {entry.stat.name}: {entry.base_stat}
          </li>
        ))}
      </ul>
    </div>
  );
}

PokemonDataView.propTypes = {
  pokemon: PropTypes.shape({
    name: PropTypes.string.isRequired,
    sprites: PropTypes.object,
    stats: PropTypes.array.isRequired,
  }).isRequired,
};
