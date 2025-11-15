"use client";
import React, { useEffect, useRef, useState } from "react";
import GameCard from "./gamecard";
import { FeedInterface } from "../types/api";
import axios from "axios";
import handleUnauthorized from "@/util/frontend/unauthorized";

function Feed() {
  const [feed, setFeed] = useState<FeedInterface[] | null>(null);
  const [ratingUI, setRatingUI] = useState<number | null>(null);
  const [rating, setRating] = useState<number | null>(null);

  const leftButtonRef = useRef<HTMLButtonElement>(null);
  const rightButtonRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function getFeed() {
      const response = await axios.get("api/feed", {
        withCredentials: true,
      });
      if (response.status !== 200) {
        setFeed(null);
      } else {
        setFeed(response.data as FeedInterface[]);
      }
    }

    getFeed();

    if (leftButtonRef.current && rightButtonRef.current && scrollRef.current) {
      leftButtonRef.current.addEventListener("click", () => {
        scrollRef.current?.scrollBy({
          top: 0,
          left: -screen.width,
          behavior: "smooth",
        });
      });

      rightButtonRef.current.addEventListener("click", () => {
        scrollRef.current?.scrollBy({
          top: 0,
          left: screen.width,
          behavior: "smooth",
        });
      });

      leftButtonRef.current?.classList.add("opacity-0");
      leftButtonRef.current?.classList.add("select-none");

      scrollRef.current.addEventListener("scroll", () => {
        if (scrollRef.current?.scrollLeft === 0) {
          leftButtonRef.current?.classList.add("opacity-0");
          leftButtonRef.current?.classList.add("select-none");
        } else {
          leftButtonRef.current?.classList.remove("opacity-0");
          leftButtonRef.current?.classList.remove("select-none");
        }

        if (scrollRef.current) {
          if (
            Math.ceil(
              scrollRef.current?.scrollLeft + scrollRef.current?.clientWidth
            ) >= scrollRef.current?.scrollWidth
          ) {
            rightButtonRef.current?.classList.add("opacity-0");
            rightButtonRef.current?.classList.add("select-none");
          } else {
            rightButtonRef.current?.classList.remove("opacity-0");
            rightButtonRef.current?.classList.remove("select-none");
          }
        }
      });
    }
  }, []);

  useEffect(() => {
    if (ratingUI === null) return;
    const retrieveCurrentRating = async () => {
      try {
        const response = await axios.get("/api/rate?id=" + ratingUI, {
          withCredentials: true,
        });
        if (response.data.user_rating) {
          setRating(response.data.user_rating);
        } else {
          setRating(0);
        }
      } catch (e) {
        handleUnauthorized(
          e as { status: number },
          window,
          "/game/" + ratingUI
        );
      }
    };

    retrieveCurrentRating();
  }, [ratingUI]);

  return (
    <div className="flex items-center justify-baseline gap-0 md:overflow-x-hidden overflow-x-visible">
      <div className="left-0 w-0 z-20">
        <button
          ref={leftButtonRef}
          className="absolute left-[50px] w-[50px] h-[50px] bg-neutral-600 rounded-full cursor-pointer shadow-xl/30 text-2xl leading-[0] transition-all duration-150 md:block hidden"
        >
          <strong>&lt;</strong>
        </button>
      </div>
      <div
        ref={scrollRef}
        className="flex items-center justify-baseline gap-2 overflow-x-scroll z-10 no-scrollbar"
      >
        {feed?.map((x, i) => {
          return (
            <GameCard
              key={i}
              title={x.title}
              year={x.release_year}
              id={x.id}
              setRatingUI={setRatingUI}
            />
          );
        })}
      </div>
      <div className="right-0 w-0 z-20">
        <button
          ref={rightButtonRef}
          className="absolute right-[50px] w-[50px] h-[50px] bg-neutral-600 rounded-full cursor-pointer shadow-xl/30 text-2xl leading-[0] transition-all duration-150 md:block hidden"
        >
          <strong>&gt;</strong>
        </button>
      </div>
      {ratingUI !== null && (
        <div
          className="w-[100vw] max-w-[100vw] h-[100vh] max-h-[100vh] overflow-hidden z-50 bg-neutral-500/15 absolute left-0 top-0 flex items-center justify-center"
          onClick={(e) => {
            e.stopPropagation();
            setRatingUI(null);
            setRating(null);
          }}
        >
          {rating !== null && (
            <div className="bg-neutral-400 w-[60vw] h-[50vh] rounded-2xl"></div>
          )}
        </div>
      )}
    </div>
  );
}

export default Feed;
