import Header from './Components/Header'
import { Outlet } from 'react-router'
import Footer from './Components/Footer'

export default function App() {
  return (
    <div className=''>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}
