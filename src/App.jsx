import { useState } from 'react'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  const inputDigit = (digit) => {
    if (waitingForNewValue) {
      setDisplay(digit)
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
      return
    }
    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const clearAll = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      let result = currentValue

      switch (operation) {
        case '+':
          result = currentValue + inputValue
          break
        case '-':
          result = currentValue - inputValue
          break
        case '*':
          result = currentValue * inputValue
          break
        case '/':
          result = inputValue !== 0 ? currentValue / inputValue : 'Error'
          break
        default:
          result = inputValue
      }

      setDisplay(String(result))
      setPreviousValue(result)
    }

    setWaitingForNewValue(true)
    setOperation(nextOperation)
  }

  const calculate = () => {
    if (!operation || previousValue === null) return

    const inputValue = parseFloat(display)
    let result = previousValue

    switch (operation) {
      case '+':
        result = previousValue + inputValue
        break
      case '-':
        result = previousValue - inputValue
        break
      case '*':
        result = previousValue * inputValue
        break
      case '/':
        result = inputValue !== 0 ? previousValue / inputValue : 'Error'
        break
      default:
        result = inputValue
    }

    setDisplay(String(result))
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(true)
  }

  const Button = ({ label, onClick, className = '' }) => (
    <button
      onClick={onClick}
      className={`calc-btn ${className}`}
    >
      {label}
    </button>
  )

  return (
    <div className="app-container">
      <div className="calculator">
        <h1 className="calc-title">Kalkulator</h1>
        <div className="calc-display">
          <div className="calc-display-prev">
            {previousValue !== null && operation && `${previousValue} ${operation}`}
          </div>
          <div className="calc-display-current">{display}</div>
        </div>
        <div className="calc-buttons">
          <Button label="AC" onClick={clearAll} className="btn-clear" />
          <Button label="+/-" onClick={() => setDisplay(String(parseFloat(display) * -1))} />
          <Button label="%" onClick={() => setDisplay(String(parseFloat(display) / 100))} />
          <Button label="÷" onClick={() => performOperation('/')} className="btn-operator" />

          <Button label="7" onClick={() => inputDigit('7')} />
          <Button label="8" onClick={() => inputDigit('8')} />
          <Button label="9" onClick={() => inputDigit('9')} />
          <Button label="×" onClick={() => performOperation('*')} className="btn-operator" />

          <Button label="4" onClick={() => inputDigit('4')} />
          <Button label="5" onClick={() => inputDigit('5')} />
          <Button label="6" onClick={() => inputDigit('6')} />
          <Button label="−" onClick={() => performOperation('-')} className="btn-operator" />

          <Button label="1" onClick={() => inputDigit('1')} />
          <Button label="2" onClick={() => inputDigit('2')} />
          <Button label="3" onClick={() => inputDigit('3')} />
          <Button label="+" onClick={() => performOperation('+')} className="btn-operator" />

          <Button label="0" onClick={() => inputDigit('0')} className="btn-zero" />
          <Button label="." onClick={inputDecimal} />
          <Button label="=" onClick={calculate} className="btn-equals" />
        </div>
      </div>
    </div>
  )
}

export default App
