import styles from './Button.module.css';

export default function Button() {

    let count = 0;
    const handleClick = (name) => {
        if (count < 3) {
            count++
            console.log(`TEST #${count} for ${name}!`)
        } else {
            window.alert(`STOP clicking, ${name}.`)
        }
    }
    const handleDoubleClick = (e) => { e.target.textContent = 'STOP CLICKING!!!' }

    return (
        <button
            type='button'
            className={styles.button}
            onClick={() => handleClick('Venedykt')}
            onDoubleClick={(e) => handleDoubleClick(e)}>
            This is a TEST button component, styled by its module
        </button>
    )
};
