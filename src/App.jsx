import Header from "./Header"
import Card from "./Card"
import { useEffect , useState} from "react";
import List from "./List";
import { BrowserRouter, Routes , Route } from "react-router";
import Layout from "./Layout";


function App() {

  const [products, setProducts] = useState([]);
  const [list , setList] = useState([]);
  const [price , setPrice] = useState(0);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, []);

  function cartFunction(product){
    setList([...list , product]);
    setPrice( parseInt(price) + parseInt(product.price))
  }

  function removeFunction(product){
    const index = list.indexOf(product);
    if(index > -1){
      list.splice(index , 1);
      setList([...list]);
       setPrice( parseInt(price) - parseInt(product.price))
    }
  }
  
  return (
  <div>
    <div className="wholeContainer">
      <BrowserRouter>
        <Routes>
          <Route path = '' element  = {<Layout list = {list}></Layout>}>
              <Route index element = {
                <div className="cardParant">
                      {
                        products.map((product , key) => {
                          return <Card index = {key} product = {product} cartFunction = {cartFunction}></Card>
                        })
                      } 
                  </div>
              }/>
              <Route path='cart' element = {
                <div className="cartContain">
                  <div className="cartBx">
                    <div className="clear">
                      <p className="cartTitleTxt">Your Cart</p>
                    </div>
                    <ul className="listParent">
                      {
                        list.length == 0 ? <li className="emptyTxt">Cart it empty...</li> : 
                          list.map((item , index) => {
                            return  (item.lenght == 0) ? <li>Cart it empty</li> : <List index = {index} item = {item} removeFunction = {removeFunction}></List>
                          })
                      }
                    </ul>
                    <div className="totalBx">
                      <p className="totalTx">Total</p>
                      <p className="totalValue">$ {price}</p>
                    </div>
                  </div>
                </div>
              }/>
            </Route>
        </Routes>
      </BrowserRouter>
    </div>
  </div>)
}

export default App
