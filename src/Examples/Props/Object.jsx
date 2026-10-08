import React from 'react';
import PropTypes from 'prop-types';

function Object({ user }) {
    return (
        <>
            <h3>Object Component</h3>
            <ul>
                <li>
                    <p>
                        Name: {user.name}
                    </p>
                </li>
                <li>
                    <p>
                        Age: {user.age}
                    </p>
                </li>
                <li>
                    <p>
                        Email: {user.email}
                    </p>
                </li>
            </ul>
        </>
    );
}

Object.propTypes = {
    user: PropTypes.shape({
        name: PropTypes.string,
        age: PropTypes.number,
        email: PropTypes.string
    })
};

export default Object;