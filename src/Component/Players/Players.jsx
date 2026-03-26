import React, { use, useState } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';
import SelecetedPlayers from '../SelecetedPlayers/SelecetedPlayers';

const Players = ({ playersPromise, setCoin, coin }) => {
    const players = use(playersPromise); // ✅ now resolves to array
    const [selectdType, setSelectedType] = useState("available");
    const [seletedPlayers, setSelectedPlayers] = useState([]);

    return (
        <div className='mx-auto'>
            <div className='flex justify-between m-5'>
                {selectdType === "available" ? <h1 className='text-2xl font-bold'>Available Players</h1>
                    : <h1 className='text-2xl font-bold'> Selected Players</h1>
                }
                <div>
                    <button
                        onClick={() => setSelectedType("available")}
                        className={`btn ${selectdType === "available" ? "bg-[#5f9783]" : "bg-red-200"} rounded-r-none rounded-2xl`}>Available</button>
                    <button
                        onClick={() => setSelectedType("selected")}
                        className={`btn ${selectdType === "selected" ? "bg-[#5f9783]" : "bg-red-200"}  rounded-l-none rounded-2xl`}>Selected <span>{seletedPlayers.length}</span></button>
                </div>
            </div>
            <p>Total Players : {players.length}</p>
            {selectdType === "available" ?
                <AvailablePlayers players={players} setCoin={setCoin} coin={coin} seletedPlayers={seletedPlayers} setSelectedPlayers={setSelectedPlayers} ></AvailablePlayers > 
                : 
                <SelecetedPlayers players={players} seletedPlayers={seletedPlayers} setSelectedPlayers={setSelectedPlayers} setCoin={setCoin} coin={coin}></SelecetedPlayers>
            }


        </div >
    );
};

export default Players;