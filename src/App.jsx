
import { Suspense, useState } from 'react';
import './App.css'
import Navbar from './components/Navbar'
import Banner from './components/homepage/banner/Banner'
import Players from './components/homepage/banner/players/Players';
import { ToastContainer } from 'react-toastify';

const fetchPlayer = async () => {
  const res = await fetch ("/data.json");
  return res.json();
};


function App() {
  const playersPromise = fetchPlayer();

  const [coin, setCoin] = useState(50000)
  
  return (
    <>
 <Navbar coin={coin} />
 <Banner/>
 <Suspense 
     fallback = {<span className="loading loading-dots loading-xl"></span>
}>
 <Players playersPromise = {playersPromise} setCoin={setCoin} coin={coin}/>
 </Suspense>


<ToastContainer />
    </>
  )
}

export default App
