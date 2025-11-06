import './App.css'
import Student from './props.jsx'

const user = {
  name : "Kiran",
  marks : 99
}

let hobbies = ["Reading","Traveling","Gaming"];

function App() {
  return (
    <Student user = {user} hobbies = {hobbies}/>

  );

}

export default App;







