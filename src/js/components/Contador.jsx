import React from "react";
import { Boton } from "../Boton";

const Contador =(props) => {


  


  return (
   
    < div className="card" style= {{width: 600, left: 350, top: 100}}>
      <div className="card-header">
       Contador Simple
      </div>
      <div className="card-body">
        <img src="https://static.vecteezy.com/system/resources/previews/009/102/019/non_2x/time-icon-fast-time-symbol-isolated-illustration-stock-free-vector.jpg" alt="Tiempo" width="80" height="80" />
        <p className="card-text">


            <div className="row">
                <p>Tiempo</p>
                <div className="col-1"><h1>{props.digitocinco}</h1></div>
                <div className="col-1"><h1>{props.digitocuatro}</h1></div>
                <div className="col-1"><h1>{props.digitotres}</h1></div>
                <div className="col-1"><h1>{props.digitodos}</h1></div>
                <div className="col-1"><h1>{props.digitouno}</h1></div>          
            </div>


        </p>
        <a href="{props.Boton}" className="btn btn-primary">Reiniciar!</a>
      </div>
    </div>
    
  )
} 
export default Contador;
