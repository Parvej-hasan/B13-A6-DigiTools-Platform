import React from "react";
import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import SelectedCard from "../../../../ui/selectedCard";

const SelectedPlayers = ({
  selectedPlayers,
  setSelectedPlayers,
  coin,
  setCoin,
}) => {
  const handleDeletSelectedPlayers = (player) => {
    const filterPlayers = selectedPlayers.filter(
      (selectedPlayer) => selectedPlayer.name !== player.name,
    );
    setSelectedPlayers(filterPlayers);
    setCoin(coin + player.price);
  };

  return (
    <div>
      <div className="space-y-5">
        { selectedPlayers.length === 0? 
        <div className="flex flex-col items-center gap-4">
          <h2 className="font-bold text-2xl">No Player Selected</h2>
          <p className="text-gray-500">Please select players from available list</p>
        </div> :
        selectedPlayers.map((player, ind) => (
      <SelectedCard key={ind} player={player} handleDeletSelectedPlayers={handleDeletSelectedPlayers} />
        ))}
      </div>
    </div>
  );
};

export default SelectedPlayers;
