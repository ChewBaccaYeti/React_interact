import ComponentC from "./ComponentC";

export default function ComponentB(props) {
    return (
        <div className='box'>
            <h1>ComponentB</h1>
            <ComponentC user={props.user} />
        </div>
    )
}