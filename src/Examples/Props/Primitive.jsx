import React from 'react';
import PropTypes from 'prop-types';

function Primitive({ message }) {
    return (
        <>
            <h3>Primitive Component</h3>
            <p>Message from parent: {message}</p>
        </>
    );
}

Primitive.propTypes = {
    message: PropTypes.string
};

export default Primitive;