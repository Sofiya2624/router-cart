function Cart({index , product , cartFunction}) {
   return (
        <div id={index} className="cardDiv">
            <img src = {product.image}/>
            <p className="title">{product.title}</p>
            <p className="price">${product.price}</p>
            <button className="btn" onClick={ () => cartFunction(product)}> Add to cart </button> 
        </div>
    );
}

export default Cart;