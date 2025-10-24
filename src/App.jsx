import {BrowserRouter, Routes,Route} from "react-router-dom";
import './App.css'

import { ItemList } from './components/ItemList/ItemList'
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer'
import { ItemDetailContainer } from './components/ItemDetailContainer/ItemDetailContainer'
import { ItemDetail } from "./components/ItemDetail/ItemDetail";
import { CartProvider } from "./context/CartContext/CartProvider";
import { Nav } from "./components/Nav/Nav";

function App() {
 
  return (
    <>
    <BrowserRouter>
    <CartProvider>
    <Nav/>
      <Routes>
        <Route path="/" element={<ItemListContainer/>} />
        <Route path="/detail/:id" element={<ItemDetailContainer/>} />
      </Routes>
     </CartProvider>
     </BrowserRouter>
    </>
  )
}

export default App
