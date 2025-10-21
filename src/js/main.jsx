import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';
import Contador from './components/Contador';

let root = ReactDOM.createRoot(document.getElementById('root'));

let contador = 0
setInterval(()=>{

let uno = Math.floor((contador/10)%10)
let dos = Math.floor((contador/1)%10)
let tres = Math.floor((contador/100)%10)
let cuatro = Math.floor((contador/1000)%10)
let cinco = Math.floor((contador/10000)%10)

contador++;


root.render(
  <React.StrictMode>
    <Contador digitocinco={cinco} digitocuatro={cuatro} digitotres={tres} digitouno={dos} digitodos={uno} /> 
  </React.StrictMode>
)



},1000)
