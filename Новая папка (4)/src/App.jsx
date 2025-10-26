import './App.css'
import Cards from './component/Cards/Cards'
import Emailes from './component/Emailes/Emailes'
import Episodes from './component/Episodes/Episodes'
import Footer from './component/Footer/Footer'
import Header from './component/Header/Header'
import Strelka from './component/Strelka/Strelka'
import Take from './component/Take/Take'

function App() {

  return (
    <>
      <Header/>
      <Take/>
      <Episodes/>
      <Strelka />
      <Emailes/>
      <Cards/>
      <Footer/>
    </>
  )
}

export default App
