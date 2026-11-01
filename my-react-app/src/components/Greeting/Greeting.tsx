import styles from './Greeting.module.css';
import PropTypes from 'prop-types';

// interface GreetingsType {
//     isLoggedIn: boolean;
//     username: string;
// }

export default function Greeting(props: any) {
    // if (props.isLoggedIn) {
    //     return <h2>Welcome {props.username}</h2>
    // }
    // else {
    //     return <h2>Please log in to continue</h2>
    // }

    const loggedIn = 
        <h2 className={styles.welcome_message}>
            Welcome {props.username}, you are logged in!
        </h2>

    const loginPrompt = 
        <h2 className={styles.login_prompt}>
            Please log in to continue.
        </h2>

    return (props.isLoggedIn ? loggedIn : loginPrompt
    )
};

Greeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
};
Greeting.defaultProps = {
    isLoggedIn: false,
    username: 'Guest',
};