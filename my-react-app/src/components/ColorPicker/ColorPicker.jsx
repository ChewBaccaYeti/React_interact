import { useState } from 'react';
import styles from './ColorPicker.module.css'

export default function ColorPicker() {
    const [color, setColor] = useState('')

    function handleChangeColor(event) {
        setColor(event.target.value)
    }

    return (
        <div className='flex flex-col justify-center items-center rounded-xl shadow-xl m-4 p-2'>
            <h1>Color Picker</h1>
            <div
                className='flex flex-col justify-center items-center border-2 border-[#08060d] rounded-lg shadow-lg'
                style={{
                    backgroundColor: color,
                    borderRadius: '0.5rem',
                    padding: '1rem',
                    marginBottom: '0.25rem',
                    width: '300px',
                    height: '300px',
                }}>
                <span style={{
                    backgroundColor: color,
                    border: `0.25em solid #FFF`,
                    borderRadius: '0.5rem',
                    color: '#000',
                    padding: '0.25rem',
                    margin: '0.25rem',
                }}>selected color is: {color}</span>
            </div>
            <div className={styles.color_picker__container}>
                <label for='color_picker'>Select a color</label>
                <input
                    id='color_picker'
                    type='color'
                    value={color}
                    onChange={handleChangeColor}
                />
            </div>
        </div>
    )
};