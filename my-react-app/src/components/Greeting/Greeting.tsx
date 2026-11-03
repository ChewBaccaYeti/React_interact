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

    return (
        <div className='flex flex-col text-[#08060d] gap-2 bg-[#08060d] border-2 border-[#c084fc] rounded-lg p-1 m-0.5'>
            {props.isLoggedIn ? loggedIn : loginPrompt}

            <button
                className='flex flex-col bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-4 m-2'
                onClick={props.onToggleLogin}
            >
                {props.isLoggedIn ? 'Log Out' : 'Log In'}
            </button>
        </div>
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