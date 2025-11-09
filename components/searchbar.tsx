"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import Image from "next/image";

import { AutocompleteInterface } from "../types/api";

function Searchbar() {
  const inputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const [results, setResults] = useState<Array<AutocompleteInterface> | null>(
    null
  );
  const [focus, setFocus] = useState<boolean>(false);

  const [focusedGame, setFocusedGame] = useState<number>(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!results) return;

      if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "Enter") {
        e.preventDefault();
      }

      if (e.key === "ArrowUp") {
        setFocusedGame((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "ArrowDown") {
        setFocusedGame((prev) => Math.min(prev + 1, results.length - 1));
      } else if (e.key === "Enter") {
        window.location.href = "/game/" + results[focusedGame].id;
      }
    },
    [results, focusedGame]
  );

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.addEventListener("input", async (e) => {
        const result = await axios.get(
          "/api/autocomplete?q=" +
            encodeURIComponent((e.target as HTMLInputElement).value)
        );

        setFocusedGame(0);

        if (
          !result ||
          result === null ||
          result.status === 404 ||
          result.data == "OK"
        ) {
          setResults(null);
          return;
        }

        setResults(result.data as Array<AutocompleteInterface>);
      });

      inputRef.current.addEventListener("focusin", () => {
        setFocus(true);
      });
    }

    if (searchRef.current) {
      searchRef.current.addEventListener("focusout", () => {
        setTimeout(() => {
          if (
            document.activeElement &&
            searchRef.current?.contains(document.activeElement)
          ) {
            return false;
          }
          setFocus(false);
        }, 0);
      });
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div
      className="w-fit h-full pt-2 flex flex-col items-start justify-start overflow-visible"
      ref={searchRef}
    >
      <form
        className="w-fit"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <input
          ref={inputRef}
          id="search-input"
          type="text"
          className="bg-white px-2 py-1 rounded-md w-[50vw] placeholder:text-neutral-500 text-black"
          placeholder="Search"
          autoComplete="off"
          spellCheck="false"
        />
      </form>
      {results != null && results.length > 0 && focus && (
        <div className="h-fit pb-[200px] w-full mt-2 bg-white z-20 text-black rounded-md">
          <ul className="md:w-[50vw] md:static w-[100vw] absolute left-0 bg-white">
            {results &&
              results.map((result, i) => {
                const isGameFocused = i === focusedGame;
                return (
                  <li key={i} className="hover:bg-neutral-200">
                    <a
                      href={"/game/" + result.id}
                      className="flex items-center justify-start h-[50px]"
                      style={{
                        backgroundColor: isGameFocused ? "#e5e5e5" : "",
                      }}
                    >
                      <Image
                        src={
                          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/" +
                          result.id +
                          "/capsule_231x87.jpg"
                        }
                        alt="Game image"
                        width={120}
                        height={120}
                        className="mr-2 w-auto h-full scale-95 rounded-md"
                      />
                      {result.title}
                    </a>
                  </li>
                );
              })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Searchbar;
