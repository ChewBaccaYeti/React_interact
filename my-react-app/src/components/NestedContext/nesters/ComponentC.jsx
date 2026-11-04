import ComponentD from "./ComponentD"

export default function ComponentC(props) {
    return (
        <div className='box'>
            <h1>ComponentC</h1>
            <ComponentD user={props.user} />
        </div>
    )
}