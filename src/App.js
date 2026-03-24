import logo from './logo.svg';
import './App.css';
import UserInfo from './UserInfo';
import { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [data, setData] = useState('');

  const fetchData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const result = await response.json();
    setData(result.name);
    setData(result.email);
    setData(result.city);
  };


  return (

    <div>
      <h1>Enter Your Name</h1>

      <input 
        type="text" 
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h2>Hello {name}</h2>

      <h1>Email</h1>

      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />

        <h2>Email: {email}</h2>

        <h1>City</h1>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        />

        <h2>City: {email}</h2>

      <button onClick={fetchData}>
        Fetch API Data
      </button>

      <h2>API Name: {data}</h2>
    </div>
  );
}

export default App;