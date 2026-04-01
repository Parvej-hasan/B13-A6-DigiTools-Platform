import { Suspense,useState } from 'react'
import './App.css'
import Navbar from './components/Navber/Navbar'
import Banner from './components/homepage/banner/banner'
import Players from './components/homepage/banner/players/players'
  import { ToastContainer} from 'react-toastify';


function App() {
  const PlayerPromise = fetch("/data.json").then(res => res.json());
  const [coin,setCoin]=useState(5000000)
  return (
    <>
      <Navbar coin={coin} />
      <Banner />
      <Suspense fallback={<span className="loading loading-ball loading-xl"></span>}>
        <Players PlayerPromise={PlayerPromise} setCoin={setCoin} coin={coin}/>
      </Suspense>
      <ToastContainer/>
    </>
  )
}

export default App;