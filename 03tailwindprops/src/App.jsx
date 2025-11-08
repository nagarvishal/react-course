
import './App.css'
import Card from './components/Card.jsx';

function App() {

    let myobj = {
        username : "vishal",
        age : 18
    }

    let newarray = [1,2,3,4,5];

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>Tailwind Test</h1>
        <Card channel="chai aur code"
              myArray={myobj}
              newArray = {newarray}
              username="vishal nagar"
              btntext = "click me"

        />
        <Card username="keshave nagar"
              btntext = "visit me"
        />

    </>
  )
}

export default App
