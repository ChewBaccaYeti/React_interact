import { useState, createContext } from 'react'
import ComponentA from './nesters/ComponentA'

export const userContext = createContext()
export default function ComponentIndex() {
    const [user, setUser] = useState('Venedykt')
    return (
        <div className='box'>
            <h1>ComponentIndex</h1>
            <h2>{`Hello, ${user}!`}</h2>
            <userContext.Provider value={user} >
                <ComponentA />
            </userContext.Provider>
        </div>
    )
}