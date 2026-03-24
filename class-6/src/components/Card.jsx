import React from 'react'

function Card(props) {
    const { cardData, changeInfo } = props;
    const { id, name, age } = cardData;

    return (
        <div className='card'>
            <p> id is : {id}</p>
            <p> name is : {name}</p>
            <p> age is : {age}</p>

            <button onClick={() => {
                changeInfo({
                    ...cardData,
                    name: "rohan"
                })
            }}>
                change info
            </button>
        </div>
    )
}

export default Card