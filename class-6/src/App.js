import React, { useState } from 'react'
import Card from './components/Card'
import BestCard from './components/BestCard'


function App() {
  const [data,setData]=useState({
    id:102,
    name: "yashu",
    age:22
})
  return (
    <div>

      <Card cardData={data} changeInfo={setData}></Card>
      {/* <BestCard cardData={data} changeInfo={setData}></BestCard> */}
    </div>
  )
}

export default App
