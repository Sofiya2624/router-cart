import { Link } from "react-router";

function Header({list}) {
    return (<div className="headerContainer clear">
        <Link to = "">
            <img src="https://www.pngall.com/wp-content/uploads/15/Amazon-Logo-White.png" className="logo"></img>
        </Link>
        <Link to = "/cart">
            <button className="cartBtn">Cart
                <span className="count">{list.length}</span>
            </button>
        </Link>
        
    </div>)
}

export default Header;