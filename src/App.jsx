import { useState } from 'react'
import './App.css'
import Header from './Components/Header/Header'
import Transport from "./Components/Transport/Transport"
import Global from "./Components/Global/Global"
import Choose from "./Components/Choose/Choose"
import Price from './Components/Price/Price'
import Footer from "./Components/Footer/Footer"
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <main>
    <Transport />
    <Global />
    <Choose />
    <Price />
    </main>
    <Footer />
    </>
  )
}

export default App
