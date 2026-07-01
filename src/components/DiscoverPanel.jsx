import { useState } from 'react'
import './DiscoverPanel.css'

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const DiscoverPanel = ({bannedAttributes, onBan, updateHistory}) => {
    const [name, setName] = useState(null);
    const [sprite, setSprite] = useState(null);
    const [primaryType, setPrimaryType] = useState(null);
    const [secondaryType, setSecondaryType] = useState(null);
    const [height, setHeight] = useState(null);
    const [weight, setWeight] = useState(null);
    const [pokedexId, setPokedexId] = useState(null);

    const callAPI = async (query) => {
        const response = await fetch(query);
        const json = await response.json();
        if (!json.name || typeof json.name !== "string") {
            console.error("API failed:", json);
            alert("API returned an error. Check console for details.");
            return;
        }
        console.log(json)
        const pType = json.types[0].type.name;
        const sType = json.types.length > 1 ? json.types[1].type.name : 'none';
        const h = json.height;
        const w = json.weight;
        const hasMatch = [pType, sType, h, w].some(x => bannedAttributes.includes(x));
        if (hasMatch) {
            searchMon();
            return;
        } else {
            setName(json.name);
            setSprite(json.sprites.front_default);
            setPrimaryType(pType);
            setSecondaryType(sType);
            setHeight(`${json.height} ft`);
            setWeight(`${json.weight} lb`);
            setPokedexId(json.id);

            updateHistory?.({'name': json.name, 'sprite': json.sprites.front_default})
        }
    }

    const searchMon = () => {
        const pokemonIndex = Math.floor(Math.random() * 1025) + 1
        let query = `https://pokeapi.co/api/v2/pokemon/${pokemonIndex}`
        callAPI(query).catch(console.error)
    }
    
    return (
        <div className="main-container">
            {pokedexId && <p>Pokemon #{pokedexId}</p>}
            {name && <p>{capitalize(name)}</p>}
            {name && <p>Select an attribute to ban it.</p>}
            {pokedexId && <div className="items">
                {primaryType && <button className={`type-badge ${primaryType}`} onClick={() => onBan(primaryType)}>{capitalize(primaryType)} </button>}
                {secondaryType && secondaryType !== 'none' && <button className={`type-badge ${secondaryType}`} onClick={() => onBan(secondaryType)}>{capitalize(secondaryType)}</button>}
                {height && <button className="measurement" onClick={() => onBan(height)}>{height}</button>}
                {weight && <button className="measurement" onClick={() => onBan(weight)}>{weight}</button>}
            </div>}
        <div className="img-div">
            {sprite && <img src={sprite}></img>}
        </div>
        <button className="discover-button" onClick={searchMon}>Discover!</button>
        </div>
    )
}

export default DiscoverPanel
