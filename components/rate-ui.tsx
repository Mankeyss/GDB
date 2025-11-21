"use client";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import handleUnauthorized from "@/util/frontend/unauthorized";
import { useAuth } from "@/lib/authprovider";

interface RateInterface {
  id: number;
  className?: string;
  iconSize?: number;
  setRatingUI?: Dispatch<SetStateAction<number | null>>;
}

const Rate: React.FC<RateInterface> = ({
  id,
  className,
  iconSize,
  setRatingUI,
}) => {
  const [rating, setRating] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);

  const { auth } = useAuth();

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

  useEffect(() => {
    async function fetchRating() {
      try {
        const response = await axios.get("/api/rate?id=" + id, {
          withCredentials: true,
        });
        if (response.data.user_rating) {
          setRating(response.data.user_rating);
        } else {
          setRating(0);
        }
      } catch {}
    }
    fetchRating();
  }, []);

  return (
    <div
      className={
        "w-fit h-[50px] flex items-center justify-between gap-2 transition-all cursor-pointer " +
        className
      }
      onMouseLeave={() => {
        setHover(null);
      }}
    >
      {[1, 2, 3, 4, 5].map((x, i) => {
        return (
          <Image
            className="cursor-pointer star-checked"
            key={i}
            src={
              hover !== null && i <= hover
                ? "/star-checked.svg"
                : hover === null && rating !== null && i <= rating - 1
                ? "/star-checked.svg"
                : "/star-unchecked.svg"
            }
            alt="Star icon"
            width={iconSize || 35}
            height={iconSize || 35}
            onClick={() => {
              rate(x);
              setRating(x);
              setRatingUI ? setRatingUI(null) : 0;
            }}
            onMouseEnter={() => {
              setHover(i);
            }}
          />
        );
      })}
    </div>
  );
};

export default Rate;
