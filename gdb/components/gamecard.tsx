import React from "react";
import Image from "next/image";

interface GameCardInterface {
  title: string;
  year: number;
}

const GameCard: React.FC<GameCardInterface> = ({ title, year }) => {
  return (
    <div className="w-[200px] h-[200px] bg-neutral-800 rounded-md overflow-hidden">
      <Image src={""} alt="" height={87} width={231} />
      <div className="pl-2 pr-2 flex flex-col items-center justify-between h-[calc(100%-75px)]">
        <p className="mt-1">
          {title} <span className="text-neutral-400">{year}</span>
        </p>
        <div className="flex items-center justify-center mt-2 mb-5">
          <button className="bg-neutral-700 text-blue-500 px-4 py-[5px] rounded-full cursor-pointer">
            &#43; Gamelist
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
