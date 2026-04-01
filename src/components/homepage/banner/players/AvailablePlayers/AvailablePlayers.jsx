import React from "react";
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa6";
import Card from "../../../../ui/card";
const AvailablePlayers = ({ players,setCoin,coin,setSelectedPlayers, selectedPlayers}) => {
  console.log(players, "players");
  return (
    <div>
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3">
      {players.map((players,ind) => {
        
        return (
          <Card  key={ind} players={players} setCoin={setCoin} coin={coin} setSelectedPlayers={setSelectedPlayers} selectedPlayers ={selectedPlayers}/>

         
        );
      })}
    </div>
    </div>
  );
};

export default AvailablePlayers;
