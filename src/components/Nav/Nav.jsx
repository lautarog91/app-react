import { Link } from "react-router-dom"
import { UseCartContext } from "../../context/CartContext/UseCartContext"

export const Nav = () => {
    const {getTotalItems} =UseCartContext()
    return(
        <nav>
            <ul>
                <li> <Link to={"/"} >Home</Link>
                </li>
                <li> <Link to={"/category/guantes"} >Guantes</Link>
                </li>
                <li> <Link to={"/category/bolsas"} >Bolsas</Link>
                </li>
                <li> <Link to={"/category/articulos"} >Articulos</Link>
                </li>
                <li><Link>Carrito</Link>
                    {getTotalItems() > 0 && (<span>{getTotalItems()} </span> )}
                </li>
            </ul>
        </nav>
    )
}