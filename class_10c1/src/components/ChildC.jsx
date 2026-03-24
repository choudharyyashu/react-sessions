import React from 'react'
import ChildD from './ChildD'
import { useContext } from 'react'
import { contextApi } from '..'

function ChildC() {
    const name=useContext(contextApi)
  
  return (
    <div>
      I am Child C
      <i>{name}</i>
      <hr />
      <ChildD />
    
    
    </div>
  )
}

export default ChildC