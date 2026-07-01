import { useState } from 'react'
import './App.css'
import DiscoverPanel from './components/DiscoverPanel'
import BanList from './components/BanList'
import History from './components/History';

function App() {

  const [bannedAttributes, setBannedAttributes] = useState([]);
  const [history, setHistory] = useState([])

  const addToBanList = (item) => {
    setBannedAttributes(prev => prev.includes(item) ? prev : [...prev, item])
  }

  const removeFromBanList = (item) => {
    setBannedAttributes(prev => prev.filter(x => x !== item));
  }

  const addToHistory = (item) => {
    setHistory(prev => [...prev, item])
  }

  return (
    <div className="outer-div">
      <div className="history-panel">
        <History history={history}/>
      </div>
      <div className="main-panel">
        <h1>Poke Vici!</h1>
        <DiscoverPanel bannedAttributes={bannedAttributes} onBan={addToBanList} updateHistory={addToHistory}/>
      </div>
      <div className="ban-list-wrapper">
        <BanList bannedAttributes={bannedAttributes} onUnban={removeFromBanList}/>
      </div>
    </div>
  )
}

export default App
