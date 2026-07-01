import './BanList.css'

function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

const BanList = ({ bannedAttributes, onUnban }) => {
    const typeNames = ['normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'];

    return (
        <div className="ban-list">
            <p>Select an attribute to unban it!</p>
            <ul className="ban-list-items">
                {bannedAttributes.map((item) => {
                    const itemClass = typeof item === 'string' && typeNames.includes(item) ? item : 'measurement';
                    return (
                        <li key={item}>
                            <button className={`ban-chip ${itemClass}`} onClick={() => onUnban(item)}>
                                {capitalize(item)}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}

export default BanList
