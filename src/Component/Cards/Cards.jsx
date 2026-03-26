import React, { useState } from 'react';
import { UserRound, Flag } from 'lucide-react';


const Cards = ({player ,setCoin ,coin ,seletedPlayers, setSelectedPlayers}) => {
    const [isSelected , setisSelected]=useState(false);
    const handleChosePlyer=()=>{
        
        const newCoin = coin-player.price;
        if(newCoin>=0){
            setCoin(newCoin)
            // toast(`${player.name} is selected!`);
        }else{
            // alert("Not enough coin to purchase this player");
            return
        }
        
        setisSelected(true);
        setSelectedPlayers([...seletedPlayers,player])
        
    }
    return (
        <div>
            <div className='flex'>
                        <div className="card bg-base-100  shadow-sm flex-1">
                            <figure>
                                <img
                                    src={player.image}
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title"><UserRound /> Name :{player.name} </h2>
                                <div className='flex justify-between items-center'>

                                    <p className='font-bold flex'> <span><Flag /></span>  {player.player_type} </p>

                                    <button className='btn'>{player.player_type}</button>
                                </div>
                                <div className="divider"></div>
                                <h2 className='text-2xl font-bold justify-between'>Rating : {player.rating}</h2>
                                <div className='flex gap-1'>
                                    <p >{player.batting_style}</p>
                                    <p className='text-right'>{player.bowling_style}</p>
                                </div>
                                <div className="card-actions justify-between mt-1">
                                    <p>Price: $ <span>{player.price}</span></p>
                                    <button 
                                    className="btn" 
                                    onClick={handleChosePlyer} 
                                    disabled={isSelected} 
                                    >
                                           {isSelected?"Selected":"Choose Player"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
        </div>
    );
};

export default Cards;