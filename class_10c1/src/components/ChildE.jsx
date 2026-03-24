import React from 'react'
import { useContext } from 'react'
import { contextApi } from '../index.js'
function ChldE() {

  const name = useContext(contextApi)

  return (
    <div>

      I am Child E
      <hr />
      <p>This name of book is : <b>{name}</b></p>
    </div>
  )
}

export default ChldE