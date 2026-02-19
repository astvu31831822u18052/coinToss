import {useState} from 'react'
import './index.css'

const headImg = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
const tailImg = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

const CoinToss = () => {
  const [resultCoinToss, setResult] = useState(headImg)
  const [headCount, setHeadCount] = useState(0)
  const [tailCount, setTailCount] = useState(0)

  const onClickCoinToss = () => {
    const toss = Math.floor(Math.random() * 2)

    if (toss === 0) {
      setResult(headImg)
      setHeadCount(prevState => prevState + 1)
    } else {
      setResult(tailImg)
      setTailCount(prevState => prevState + 1)
    }
  }

  const total = headCount + tailCount

  return (
    <div className='app-container'>
      <div className="card-container">
      <h1 className='heading'>Coin Toss Game</h1>
      <p>Heads (or) Tails</p>
      <img className='coinimg' src={resultCoinToss} alt="toss result" />
      <button type="button" onClick={onClickCoinToss} className='button'>
        Toss Coin
      </button>
      <div className="results">
        <p>Total: {total}</p>
        <p>Heads: {headCount}</p>
        <p>Tails: {tailCount}</p>
      </div>
      </div>
    </div>
  )
}

export default CoinToss
