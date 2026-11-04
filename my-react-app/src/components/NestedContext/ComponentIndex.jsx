import { useState } from 'react'
import ComponentA from './nesters/ComponentA'

export default function ComponentIndex() {
    const [user, setUser] = useState('Venedykt')
    return (
        <div className='box'>
            <h1>{`Hello, ${user}!`}</h1>
            <ComponentA user={user} />
        </div>
    )
}