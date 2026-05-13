import React from 'react';
import PropTypes from 'prop-types';

function Array({ items }) {
    return (
        <>
            <h3>Array Component</h3>
            <ul>
                {items.map((item, index) =>(
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </>
    );
}

Array.propTypes = {
    items: PropTypes.array,
}

export default Array;