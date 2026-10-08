import React from 'react';
import PropTypes from 'prop-types';

export default function ErrorView({ message }) {
  return (
    <div role="alert" style={{ color: '#ff6b6b', fontSize: 18 }}>
      <strong>Oops:</strong> {message}
    </div>
  );
}

ErrorView.propTypes = {
  message: PropTypes.string.isRequired,
};
