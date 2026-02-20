import React from 'react'
import {bancos} from './assets/bancos.js'

const Tercer = () => {
  return (
    <div>
        <h1>Lista de Bancos Internacionales</h1>
        <ul>
        {bancos.map((b) => (
            <li key={b.id}>
                {b.id} — {b.name}
            </li>
            ))}
        </ul>
    </div>
  )
}

export default Tercer