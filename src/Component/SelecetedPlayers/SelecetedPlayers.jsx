import React from 'react';
import { Trash2 } from 'lucide-react';

const SelecetedPlayers = ({ seletedPlayers, players ,setSelectedPlayers ,setCoin,coin}) => {
    const handleDelete=(splayer)=>{
        const filterPlayer = seletedPlayers.filter(sp=> sp.name!==splayer.name);
        setSelectedPlayers(filterPlayer);
        setCoin(coin + splayer.price)
    }
    return (

        <div  >
            <h1>Selected players :{seletedPlayers.length} / {players.length} </h1>
            {
                seletedPlayers.length===0?
                <div className='border-2 m-4 p-4 text-2xl font-bold text-center'>
                    <p>No content selected</p>
                    <p>Please select players </p>
                </div>
                
               : seletedPlayers.map((splayer, index) => (
                    <div key={index} className='flex justify-between items-center border-2 m-3 p-2'>
                        {/* first div */}
                        <div className='flex space-x-2'>
                            <img src={splayer.image} alt="" className='w-10' />
                            <div>
                                <p> Name : {splayer.name}</p>
                                <p>Rating : {splayer.rating}</p>
                            </div>
                        </div>
                         {/* 2nd  div button  */}
                        <button className='btn btn-ghost text-red-500' onClick={()=>handleDelete(splayer)}>
                            <Trash2 />
                        </button>
                    </div>
                ))
            }

        </div>
    );
};

export default SelecetedPlayers;