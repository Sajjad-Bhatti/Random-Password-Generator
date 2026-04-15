import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { LC, NC, SC, UC } from './data/Passchar';

function App() {

  let [upperCase, setUpperCase] = useState(false);
  let [lowerCase, setLowerCase] = useState(false);
  let [number, setNumber] = useState(false);
  let [symbols, setSymbols] = useState(false);
  let [passLenght, setPassLengh] = useState(10);
  let [fpass, setFpass] = useState("");



  let createPass = () => {
    let finalPass = ''
    let char = ''

    if (upperCase || lowerCase || number || symbols) {
      if (upperCase) char += UC
      if (lowerCase) char += LC
      if (number) char += NC
      if (symbols) char += SC
      for (let i = 0; i < passLenght; i++) {
        finalPass += char.charAt(Math.floor(Math.random() * char.length))
      }

      setFpass(finalPass);

    } else {
      alert("Atleast Check one checkBox!");
    }
  }

  let copPass = () => {
    navigator.clipboard.writeText(fpass);
  }
  return (
    <>
      <div className='passwordBox'>
        <h2>Password Generator</h2>
        <div className='passwordBoxin'>
          <input type='text' value={fpass} readOnly />
          <button onClick={copPass}>Copy</button>
        </div>

        <div className='passwordlength'>
          <label>Password Lenght</label>
          <input type='number' max={20} min={10}
            value={passLenght}
            onChange={(event) => setPassLengh(event.target.value)}
          />

        </div>

        <div className='checkbox1'>
          <label>Include uppercase letters</label>
          <input type='checkbox' checked={upperCase} onChange={() => setUpperCase(!upperCase)} />

        </div>

        <div className='checkbox1'>
          <label>Include lowercase letters</label>
          <input type='checkbox' checked={lowerCase} onChange={() => setLowerCase(!lowerCase)} />

        </div>

        <div className='checkbox1'>
          <label>Include numbers </label>
          <input type='checkbox' checked={number} onChange={() => setNumber(!number)} />

        </div>

        <div className='checkbox1'>
          <label>Include symbols</label>
          <input type='checkbox' checked={symbols} onChange={() => setSymbols(!symbols)} />

        </div>

        <button className='btn1' onClick={createPass}>Generate Password</button>




      </div>
    </>
  );
}

export default App;
