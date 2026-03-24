function BestCard({ cardData, changeInfo }) {
    return (
        <div className='card'>
            <p>id: {cardData.id}</p>
            <p>name: {cardData.name}</p>
            <p>Age: {cardData.age}</p>

            <button onClick={() => {
                changeInfo({ ...cardData, name: "shyam" })
            }}>
                Change Name
            </button>
        </div>
    )
}

export default BestCard