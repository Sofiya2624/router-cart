import { Outlet } from "react-router"
import Header from "./Header";

function Layout({list}) { 
    return (
    <div>
        <Header list = { list }/>
        <Outlet/>
    </div>
  )
}

export default Layout;