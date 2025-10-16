import React, { Component } from 'react'

export default class MenuRutas extends Component {
  render() {
    return (
      <ul>
        <li>
            <a href="/">Home</a>
        </li>
        <li>
            <a href="/cine">Cine</a>
        </li>
        <li>
            <a href='/musica'>Musica</a>
        </li>
        <li>
            <a href='/formsimple'>Formulario</a>
        </li>
        <li>
            <a href='/collatz'>Formulario</a>
        </li>
        <li>
            <a href='/tablamultiplicar'>TablaMultiplicar</a>
        </li>
        <li>
            <a href='/tablamultiplicar2'>TablaMultiplicar2</a>
        </li>
        <li>
            <a href='/tablamultiplicar2profe'>TablaMultiplicar2profe</a>
        </li>
        <li>
            <a href='/seleccionarmultiple'>Seleccionar multiples</a>
        </li>
      </ul>
    )
  }
}
