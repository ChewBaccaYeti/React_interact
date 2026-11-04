export default function ComponentD(props) {
    return (
        <div className='box'>
            <h1>ComponentD</h1>
            <h2>{`Goodbye, ${props.user}!`}</h2>
        </div>
    )
}