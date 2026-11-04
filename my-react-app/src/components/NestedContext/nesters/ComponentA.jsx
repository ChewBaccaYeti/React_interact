import ComponentB from "./ComponentB";

export default function ComponentA(props) {
    return (
        <div className='box'>
            <h1>ComponentA</h1>
            <ComponentB user={props.user} />
        </div>
    )
}