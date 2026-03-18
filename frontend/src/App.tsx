import { Outlet } from "react-router-dom"
import Header from "./components/header"
import Footer from "./components/footer"
import whatsappLogo from "./assets/icons8-whatsapp-96.svg"
import { useEffect, useState } from "react"

const App = () => {
  const [whatsappSize, setWhatsAppSize] = useState(0)

  
  useEffect(() => {
    const interval = setInterval(() => {
      if(whatsappSize === 0)
        setWhatsAppSize(-100)
      else
        setWhatsAppSize(0)
    }, 100);
    return () =>  clearInterval(interval)
  },[whatsappSize])

  return (
    <main className="relative">
      {/* header */}
      <Header />
      <div className="mt-20">
        <Outlet />
      </div>
      {/* fixed whatsapp logo  */}
      <a 
        className="fixed bottom-10 right-8 cursor-pointer"
      >
        <img
          src={whatsappLogo}
          alt="whatsappLogo"
          className={`w-[80px] transition-all`}
          style={{ transform: `rotateZ(${whatsappSize}deg)`}}
        />
      </a>
      
      {/* footer */}
      <Footer />
    </main>
  )
}

export default App
