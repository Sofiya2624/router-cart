function List({index , item , removeFunction}) {
    return (
        <div id= {index} className="cardDiv">
            <img src= {item.image} />
            <p className="title">{item.title}</p>
            <p className="price"> ${item.price}</p>
            <button className="btn" onClick={ () => removeFunction(item)}> Remove to cart </button> 
        </div>
    );
}

export default List;