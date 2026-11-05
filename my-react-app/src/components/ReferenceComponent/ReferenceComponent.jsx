import { useState, useEffect, useRef } from 'react'

export default function RefComponent() {
    let [number, setNumber] = useState(0)
    const inputRef = useRef(null)
    const inputRef1 = useRef(null)
    const inputRef2 = useRef(null)

    useEffect(() => {
        console.log('COMPONENT RENDERED')
    })

    function handleClick() {
        setNumber(n => n + 1)
        inputRef.current.focus()
        inputRef.current.style.border = '4px solid #f54927'
        inputRef.current.style.backgroundColor = '#bbf7d0'
        inputRef1.current.style.backgroundColor = ''
        inputRef2.current.style.backgroundColor = ''
    }
    function handleClick1() {
        setNumber(n => n + 1)
        inputRef1.current.focus()
        inputRef1.current.style.border = '4px solid #f54927'
        inputRef1.current.style.backgroundColor = '#bbf7d0'
        inputRef.current.style.backgroundColor = ''
        inputRef2.current.style.backgroundColor = ''
    }
    function handleClick2() {
        setNumber(n => n + 1)
        inputRef2.current.focus()
        inputRef2.current.style.border = '4px solid #f54927'
        inputRef2.current.style.backgroundColor = '#bbf7d0'
        inputRef1.current.style.backgroundColor = ''
        inputRef.current.style.backgroundColor = ''
    }

    return (
        <div className='flex flex-col justify-center items-center gap-2 rounded-lg p-1 m-1 border-2 border-blue-500'>
            <button className='cursor-pointer border-2 border-red-500 rounded-lg bg-blue-500 p-1 m-1' type='button' onClick={handleClick}>Click +1 {number}</button>
            <br />
            <input className='cursor-pointer border-2 border-blue-500 rounded-lg bg-red-500 p-1 m-1' type='text' ref={inputRef} />
            <br />
            <button className='cursor-pointer border-2 border-red-500 rounded-lg bg-blue-500 p-1 m-1' type='button' onClick={handleClick1}>Click +1 {number}</button>
            <br />
            <input className='cursor-pointer border-2 border-blue-500 rounded-lg bg-red-500 p-1 m-1' type='text' ref={inputRef1} />
            <br />
            <button className='cursor-pointer border-2 border-red-500 rounded-lg bg-blue-500 p-1 m-1' type='button' onClick={handleClick2}>Click +1 {number}</button>
            <br />
            <input className='cursor-pointer border-2 border-blue-500 rounded-lg bg-red-500 p-1 m-1' type='text' ref={inputRef2} />
        </div>
    )
}