function Card(props) {
    return <>
        <div className="Card">
            <img 
            className="ProdImg" 
            src={props.imgUrl} 
            alt={props.name}
            onError={(e) => {
                e.target.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8watGkfA9TOtdzR9JvkXzaDEO5s3XW0FILA&s";
            }}
            />
            <h2>{props.name}</h2>
            <p>{props.description}</p>
        </div>
    </>
}

export default Card