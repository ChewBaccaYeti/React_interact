import { useState, useEffect, useRef } from 'react'
import styles from './StopWatch.module.css'

export default function StopWatch() {
    const [isRunning, setIsRunning] = useState(false)
    const [elapsedTime, setElapsedTime] = useState(0)
    const intervalIdRef = useRef(null)
    const startTimeRef = useRef(0)

    useEffect(() => {
        if (isRunning) {
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current)
            }, 10)
        }
        return () => {
            clearInterval(intervalIdRef.current)
        }
    }, [isRunning])

    function startWatch() {
        setIsRunning(true)
        startTimeRef.current = Date.now() - elapsedTime
    }
    function stopWatch() {
        setIsRunning(false)
    }
    function resetWatch() {
        setElapsedTime(0)
        setIsRunning(false)
    }
    function formatWatch() {
        let hours = Math.floor(elapsedTime / (1000 * 60 * 60))
        let minutes = Math.floor(elapsedTime / (1000 * 60) % 60)
        let seconds = Math.floor(elapsedTime / (1000) % 60)
        let milliseconds = Math.floor((elapsedTime % 1000) / 10)

        hours = String(hours).padStart(2, '0')
        minutes = String(minutes).padStart(2, '0')
        seconds = String(seconds).padStart(2, '0')
        milliseconds = String(milliseconds).padStart(2, '0')

        return `${hours}:${minutes}:${seconds}:${milliseconds}`
    }

    return (
        <div className={styles.stop_watch__container}>
            <span className={styles.dispaly_watch}>{formatWatch()}</span>
            <div className={styles.control_watch}>
                <button className={styles.stop_watch__start_btn} type='button' onClick={startWatch}>Start</button>
                <button className={styles.stop_watch__reset_btn} type='button' onClick={resetWatch}>Reset</button>
                <button className={styles.stop_watch__stop_btn} type='button' onClick={stopWatch}>Stop</button>
            </div>
        </div>
    )
}