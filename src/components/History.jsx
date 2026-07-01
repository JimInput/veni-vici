import './History.css'

function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

const History = ({ history }) => {
    return (
        <>
            <p>Previous Pokemon:</p>
            <ul className="history-items">
                {history.map((item) => (
                    <li key={item.id ?? item.name}>
                        <p>{capitalize(item.name)}</p>
                        {item.sprite && <img src={item.sprite} alt={item.name} />}
                    </li>
                ))}
            </ul>
        </>
    )
}

export default History