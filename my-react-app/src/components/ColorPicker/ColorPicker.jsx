import { useState } from 'react';
import styles from './ColorPicker.module.css'

export default function ColorPicker() {
    const [color, setColor] = useState('')

    function handleChangeColor(event) {
        setColor(event.target.value)
    }

    return (
        <div className='flex flex-col justify-center items-center text-[#08060d] bg-[#f4f3ec] rounded-xl shadow-2xl m-4 p-2'>
            <h1>Color Picker</h1>
            <div
                className='flex flex-col justify-center items-center rounded-lg shadow-lg'
                style={{
                    backgroundColor: color,
                    borderRadius: '0.5rem',
                    padding: '1rem',
                    margin: '1rem',
                    width: '300px',
                    height: '300px',
                }}>
                <span style={{
                    backgroundColor: color,
                    border: `0.25em solid #f4f3ec`,
                    borderRadius: '0.5rem',
                    color: '#08060d',
                    padding: '1rem',
                    margin: '1rem',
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