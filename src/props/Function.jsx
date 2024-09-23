import React from 'react';
import PropTypes from 'prop-types';

function Function({ onClick }) {
    return (
        <>
            <h3>Function Component</h3>
            <button onClick={onClick}>Click Me!</button>
        </>
    );
}

Function.propTypes = {
    onClick: PropTypes.func
};

export default Function;