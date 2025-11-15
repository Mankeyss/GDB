import React, { Dispatch, SetStateAction } from "react";
import Image from "next/image";

interface GameCardInterface {
  title: string;
  year: number;
  id: string;
  setRatingUI: Dispatch<SetStateAction<number | null>>;
}

const GameCard: React.FC<GameCardInterface> = ({
  title,
  year,
  id,
  setRatingUI,
}) => {
  return (
    <div className="min-w-[170px] min-h-[250px] w-[170px] h-[250px] bg-neutral-800 rounded-md overflow-hidden">
      <a href={"/game/" + id}>
        <Image
          src={`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/header.jpg?t=1749053861`}
          alt=""
          height={87}
          width={231}
        />
      </a>
      <div className="pl-2 pr-2 flex flex-col items-center justify-between h-[calc(100%-75px)]">
        <a className="mt-1 hover:underline" href={"/game/" + id}>
          {title} <span className="text-neutral-400">{year}</span>
        </a>
        <div className="flex items-center justify-center mt-2 mb-5">
          <button
            className="bg-neutral-700 text-blue-500 px-4 py-[5px] rounded-full cursor-pointer flex flex-nowrap gap-1"
            onClick={() => {
              setRatingUI(Number(id));
            }}
          >
            <Image
              src={"/star-gamecard.svg"}
              alt="star-icon"
              height={18}
              width={18}
              className="mb-1"
            />
            Rate
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
