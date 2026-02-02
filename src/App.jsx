import { useState } from 'react';
import './App.css'
import Vehicle from './Vehicle.jsx'
import Greeting from './practice.jsx';
import Card from './profilecard.jsx';
import ToggleMessage from './toggle.jsx';
import TodoList from './todolist.jsx';
import Form from './form.jsx'
import Api from './Api.jsx';
import Counterfetch from './Counterfetch.jsx';
import ReusableApi from './Reusableapi.jsx';
import Search from './search.jsx';
import Parent from './Parent.jsx';
import Reusablecard from './card.jsx'
import Timer from './Timer.jsx';
import Counter from './counter.jsx';

function kwtohp(kw) {
  return kw * 1.36;
}
function App() {
  const myobj = {
    name: "Fiat",
    model: "500",
    color: "white"
  }
  const x = 5;
  const [input,setInput] = useState("");
  const [name, setName] = useState("");
  const [age,setAge] = useState(0)
  const [mes,setMes] = useState("")

  return (
    <>
    <div className='App'>
      <Counter />
      <Timer />
      <Reusablecard />
      <Parent/>
      <Search />
      <ReusableApi
          url="https://jsonplaceholder.typicode.com/users"
          renderitem={(user) => <p key={user.id}>{user.name}</p>}
      />

      <Counterfetch />
      <Api />
      <TodoList />
      <Form />
      <input type='text' placeholder='Enter name' value={input} onChange={(e) =>setInput(e.target.value)}></input>
      <Greeting name={input}/>
      <input type='text' placeholder='Enter name' value={name} onChange={(e)=> setName(e.target.value)}></input>
      <input type='number' placeholder='Enter age' value={age} onChange={(e)=> setAge(e.target.value)}></input>
      <Card name={name} age={age}/>
      <input type='text' placeholder='Enter mes' value={mes} onChange={(e) =>setMes(e.target.value)}></input>
      <ToggleMessage mes={mes} />
      <h1>Hello World!</h1>
      <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
      <p>It has {kwtohp(218)} horsepower</p>
    </div>
    <h1>{(x) < 10 ? "Banana" : "Apple"}</h1>
    <Vehicle />
    </>
  )
}

export default App;
