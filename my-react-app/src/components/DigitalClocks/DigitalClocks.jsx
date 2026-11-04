import React from 'react'
import styles from './DigitalClocks.module.css'

export default function DigitalClocks() {

    const [clocks, setClocks] = React.useState(new Date())

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setClocks(new Date())
        }, 1000)
        return () => {
            clearInterval(intervalId)
        }
    })

    function formatTime() {
        let hours = clocks.getHours()
        let minutes = clocks.getMinutes()
        let seconds = clocks.getSeconds()
        const meridiem = hours >= 12 ? 'PM' : 'AM'

        hours = hours % 12 || 12

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}/${meridiem}`
    }

    function padZero(number) {
        return (number < 10 ? '0' : '') + number
    }

    return (
        <div className={`${styles.digit_container} flex flex-col justify-start items-center text-[#08060d] bg-[#f4f3ec] rounded-xl shadow-xl m-4`}>
            <span className='text-[#f4f3ec] text-8xl backdrop-blur-3xl font-bold rounded-t-xl text-shadow-lg shadow-2xl py-4 w-full'>{formatTime()}</span>
        </div>
    )
}