"use client";
import React, { useEffect, useRef } from "react";
import Searchbar from "./searchbar";
import Link from "next/link";
import { useAuth } from "@/lib/authprovider";

function NavBar() {
  const { auth } = useAuth();

  const expandRef = useRef<HTMLDivElement>(null);

  const handleExpand = function () {
    const el = expandRef.current;
    if (!el) return;

    el.classList.remove("invisible");
    el.focus();

    const onBlur = () => {
      setTimeout(() => {
        if (document.activeElement && !el.contains(document.activeElement)) {
          el.classList.add("invisible");
          el.removeEventListener("blur", onBlur);
        }
      }, 0);
    };

    el.addEventListener("blur", onBlur);
  };

  return (
    <div className="h-[50px] bg-neutral-800 flex items-center justify-between px-5 overflow-visible">
      <Link className="text-white text-xl" href="/">
        GDB
      </Link>
      <Searchbar />
      <div className="flex gap-5">
        {auth && (
          <Link href={"/gamelist"} className="md:block hidden">
            Gamelist
          </Link>
        )}
        {auth && (
          <div>
            <button
              className="cursor-pointer"
              onClick={() => {
                handleExpand();
              }}
            >
              Account
            </button>
            <div
              ref={expandRef}
              tabIndex={-1}
              className="w-[150px] h-[150px] bg-neutral-500 absolute mt-2 right-0 z-100 flex flex-col items-center justify-around invisible"
            >
              <Link className="md:hidden block" href={"/gamelist"}>
                Gamelist
              </Link>
              <Link href={"/settings"}>Settings</Link>
              <Link href={"/logout"}>Log out</Link>
            </div>
          </div>
        )}
        {auth === false && <Link href="/login">Sign in</Link>}
      </div>
    </div>
  );
}

export default NavBar;
