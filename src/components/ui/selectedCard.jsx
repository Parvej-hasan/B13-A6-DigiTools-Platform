import React from 'react';
import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const selectedCard = ({ player, handleDeletSelectedPlayers }) => {
    return (
        <div>
                <div
           
            className="flex items-center gap-6 justify-between p-10 rounded-2xl border"
          >
            <div className="flex items-center gap-6">
              <img
                src={player.image}
                alt={player.name}
                className="h-[75px] w-auto rounded-md"
              />
              <div>
                <h2 className="flex items-center gap-2 font-semibold text-2xl">
                  <FaUser /> {player.name}
                </h2>
                <p>{player.type}</p>
              </div>
            </div>
            <button
              className="btn text-red-700"
              onClick={() => handleDeletSelectedPlayers(player)}
            >
              <MdDelete />
            </button>
          </div>
        </div>
    );
};

export default selectedCard;