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
      </ul>
    )
  }
}
