import React, { useState, useEffect } from 'react';

export function Boton() {
  const [boton, setBoton] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    let intervalo;
    if (activo) {
      intervalo = setInterval(() => {
        setContador(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(intervalo);
  }, [activo]);

  const iniciarContador = () => {
    setActivo(true);
  };

}

