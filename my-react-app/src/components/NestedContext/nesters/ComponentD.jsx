import { useContext } from 'react'
import { userContext } from '../ComponentIndex'

export default function ComponentD(props) {
    const user = useContext(userContext)
    return (
        <div className='box'>
            <h1>ComponentD</h1>
            <h2>{`Goodbye, ${user}!`}</h2>
        </div>
    )
}