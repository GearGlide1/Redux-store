import './App.css'
import { useDispatch } from 'react-redux';
import counter from './Redux/counter'
import CounterDisplay from './CounterDisplay'

function App() {
  const dispatch = useDispatch();
  return (
    <>
      <CounterDisplay />
      <button onClick={() => dispatch(counter.actions.increment())}>Increment</button>
      <button onClick={() => dispatch(counter.actions.decrement())}>Decrement</button>
    </>
  )
}
 
export default App
