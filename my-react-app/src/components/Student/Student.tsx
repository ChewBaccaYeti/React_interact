import PropTypes from 'prop-types';

export default function Student(props: any) {
    const styles = {
        backgroundColor: 'rgba(192, 132, 252, 0.5)',
        border: '1.5px solid #c084fc',
        borderRadius: '6px',
        color: '#08060d',
        padding: '1em',
        margin: '0.5em',
    }

    return (
        <div style={styles}>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student status: {props.isStudent ? 'Yes' : 'No'}</p>
        </div>
    )
};

Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
};
Student.defaultProps = {
    name: 'Guest',
    age: 0,
    isStudent: false,
};