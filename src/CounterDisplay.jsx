import { useSelector } from 'react-redux'

function CounterDisplay() {
  const count = useSelector(state => state.counter)

  return <h1>Counter value from Redux store: {count}</h1>
}

export default CounterDisplay
