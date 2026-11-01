export default function Cards() {

    const students = [
        { id: 'S1', name: 'Alice' },
        { id: 'S2', name: 'Bob' },
        { id: 'S3', name: 'Charlie' },
    ]

    const styles = {
        backgroundColor: 'rgba(192, 132, 252, 0.5)',
        border: '1.5px solid #c084fc',
        borderRadius: '6px',
        color: '#08060d',
        padding: '1em',
        margin: '0.5em',
    }

    return (
        <ul style={{ listStyleType: 'none', padding: '0px', display: 'flex', flexDirection: 'column', gap: '6px', }}>
            {students.map(
                (student) => (
                    <li key={student.id}><div style={styles}>{student.name}</div></li>
                )
            )}
        </ul>
    )
};