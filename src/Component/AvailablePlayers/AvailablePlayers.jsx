import React from 'react';
import { UserRound, Flag } from 'lucide-react';
import Cards from '../Cards/Cards';

const AvailablePlayers = ({ players ,setCoin ,coin ,seletedPlayers, setSelectedPlayers}) => {


    return (
        <div className='grid grid-cols-3 gap-2'>
            {
                players.map((player,ind) => (

                    <Cards key={ind} player={player} setCoin={setCoin} coin={coin} seletedPlayers={seletedPlayers} setSelectedPlayers={setSelectedPlayers}></Cards>
                ))
            }

        </div>
    );
};

export default AvailablePlayers;