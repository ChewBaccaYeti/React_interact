import PropTypes from 'prop-types';

function List(props: any) {
    const itemList = props.items

    //? lexicographic sorting
    // fruits.sort((a, b) => a.name.localeCompare(b.name)) // ALPHABETICAL
    // fruits.sort((a, b) => b.name.localeCompare(a.name)) // REVERSE ALPHABETICAL
    itemList.sort((a: any, b: any) => (a.calories) - (b.calories)) // NUMERIC
    // fruits.sort((a, b) => b.calories - a.calories) // REVERSE NUMERIC

    const listItems = itemList.map((item: any) => (
        <li key={item.id}>
            {item.name}:&nbsp;<b>{item.calories}</b>
        </li>)
    )
    const category = props.category

    const lowCalFruits = itemList.filter((fruit: any) => fruit.calories < 100)
    const highCalFruits = itemList.filter((fruit: any) => fruit.calories >= 100)

    const lowCalfruitsList = lowCalFruits.map((fruit: any) => (
        <li key={fruit.id}>
            {fruit.name}:&nbsp;<b>{fruit.calories}</b>
        </li>)
    )

    const highCalfruitsList = highCalFruits.map((fruit: any) => (
        <li key={fruit.id}>
            {fruit.name}:&nbsp;<b>{fruit.calories}</b>
        </li>)
    )

    return (
        <div className='flex flex-col gap-2 text-[#08060d] bg-[#C084FC80] border-2 border-[#c084fc] rounded-lg p-4 m-2'>
            <h3 className='font-bold'>{category}</h3>
            <ol><b>General list:</b> {listItems}</ol> <br />
            <ul><b>Low calories list:</b> {lowCalfruitsList}</ul> <br />
            <ul><b>High calories list:</b> {highCalfruitsList}</ul> <br />
        </div>
    )
};

List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number,
            name: PropTypes.string,
            calories: PropTypes.string,
        })
    ),
};
List.defaultProps = {
    category: 'Category',
    items: [],
};

export default List;