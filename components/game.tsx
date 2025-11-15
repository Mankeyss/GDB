"use client";
import React, { useEffect, useState } from "react";
import { GamePageInterface } from "../types/api";
import Image from "next/image";
import axios from "axios";
import handleUnauthorized from "@/util/frontend/unauthorized";

interface GameInformationInterface {
  id: number;
}

const GameInformation: React.FC<GameInformationInterface> = ({ id }) => {
  const [game, setGame] = useState<GamePageInterface>();

  useEffect(() => {
    async function GetData() {
      const response = await axios.get("/api/game?id=" + id);

      setGame(response.data as GamePageInterface);
    }

    GetData();
  }, [id]);

  async function rate(rating: number) {
    try {
      await axios.post(
        "/api/rate?id=" + id,
        { rating: rating },
        { withCredentials: true }
      );
    } catch (e) {
      handleUnauthorized(e as { status: number }, window);
    }
  }

  return (
    <div>
      {game && (
        <div
          style={{
            background: `url(${game.background_image})`,
          }}
        >
          <div className="px-5 pt-2 backdrop-blur-md backdrop-brightness-50 overflow-hidden">
            <div className="flex flex-col">
              <p className="text-2xl">
                {game.title}{" "}
                {!game.rating && (
                  <span className="px-2 py-1 rounded-md bg-neutral-500">
                    Not Yet Rated
                  </span>
                )}
                {game.rating && (
                  <span
                    className="px-2 py-1 rounded-md"
                    style={{
                      backgroundColor: `rgb(${((5 - game.rating) / 4) * 255}, ${
                        ((game.rating - 1) / 4) * 255
                      }, 0)`,
                    }}
                  >
                    {game.rating.toFixed(1)}
                  </span>
                )}
              </p>
              <p className="text-neutral-400">{game.release_year}</p>
            </div>
            <div className="flex">
              {game.images
                .sort((a, b) => Number(a.image_id) - Number(b.image_id))
                .filter((x) => Number(x.image_id) <= 2)
                .map((x, i) => {
                  return (
                    <Image
                      key={i}
                      src={x.url}
                      alt="Game image"
                      height={1500}
                      width={1500}
                      className={
                        "h-[337px] w-[600px] mt-2 rounded-2xl hover:scale-105 transition-all shadow-xl/50 object-cover" +
                        (i === 0 ? "" : " ml-[-50px]")
                      }
                      loading="eager"
                      style={{ zIndex: game.images.length - i }}
                    />
                  );
                })}
            </div>
            <div className="flex items-center justify-baseline gap-2">
              {game.genres.map((x, i) => {
                return (
                  <div
                    className="border-[1px] border-neutral-300 px-2 py-[2px] rounded-full mt-2 mb-2"
                    key={i}
                  >
                    {x.genre}
                  </div>
                );
              })}
            </div>
            <div className="bg-[rgb(0,0,0,0.15)] shadow-[0px_0px_5px_rgba(0,0,0,0.5)] rounded-2xl">
              <span
                dangerouslySetInnerHTML={{ __html: game.description }}
                className="backdrop-blur-3xl block px-2 pt-1"
              />
            </div>
          </div>
          <div className="fixed bg-blue-300 w-[50px] h-[50px] bottom-[15px] right-[15px] rounded-full hover:w-[223px] transition-all flex items-center justify-end hover:[&>*]:translate-x-[0px] overflow-hidden">
            <div className="w-fit h-[50px] flex items-center justify-between pl-2 pr-2 gap-2 translate-x-[-168px] transition-all">
              {[1, 2, 3, 4, 5].map((x, i) => {
                return (
                  <Image
                    key={i}
                    src={"/star-unchecked.svg"}
                    alt="Star icon"
                    width={35}
                    height={35}
                    onClick={() => {
                      rate(x);
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameInformation;
