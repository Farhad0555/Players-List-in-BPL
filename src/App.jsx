import { Suspense, useState } from 'react';
import './App.css';
import Banner from './Component/Banner/Banner';
import Navbar from './Component/Navbar/Navbar';
import Players from './Component/Players/Players';

const fetchPlayers = async () => {
  const res = await fetch("/data.json");
  return res.json(); // parse JSON
};

const playersPromise = fetchPlayers();

function App() {
  const [coin, setCoin] = useState(50000);
  return (
    <>
      <Navbar coin={coin} />
      <Banner />
      <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
        <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin} />
      </Suspense>
    
    </>
  );
}

export default App;