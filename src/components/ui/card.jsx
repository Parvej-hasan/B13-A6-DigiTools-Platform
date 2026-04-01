import React from "react";
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa6";
  import { ToastContainer, toast } from 'react-toastify';

const Card = ({ players, setCoin, coin, setSelectedPlayers, selectedPlayers }) => {

  const isSelected = selectedPlayers.some(p => p.name === players.name);

  const handleChoosePlayer = () => {
    const newCoin = coin - players.price;
    if (newCoin >= 0) {
      setCoin(newCoin);
     toast.success(`${players.name} is selected`);
      setSelectedPlayers([...selectedPlayers, players]);
    } else {
      toast.error("মাংগের নাতি কয়েন নাই");
    }
  };

  return (
    <div>
      <div className="card bg-base-100 w-full shadow-sm">
        <figure className="h-56 overflow-hidden">
          <img src={players.image} alt="Shoes"  className="h-full w-auto object-contain"/>
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            <FaUser />
            {players.name}
          </h2>
          <div className="flex justify-between gap-2 items-center">
            <div className="flex gap-2 items-center">
              <FaFlag />
              <p>{players.country}</p>
            </div>
            <button className="btn">{players.type}</button>
          </div>
          <div className="divider"></div>
          <h2 className="font-bold">({players.rating})</h2>
          <div className="flex justify-between gap-4 font-bold">
            <p>{players.battingStyle}</p>
            <p className="text-right">{players.bowlingStyle}</p>
          </div>
          <div className="card-actions justify-between items-center">
            <p className="font-semibold">Price:${players.price}</p>
            <button
              className="btn"
              onClick={handleChoosePlayer}
              disabled={isSelected}
            >
              {isSelected ? "Selected" : "Choose Player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;