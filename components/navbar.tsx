import React from "react";
import Searchbar from "./searchbar";
import Link from "next/link";

function NavBar() {
  return (
    <div className="h-[50px] bg-neutral-800 flex items-center justify-between px-5 overflow-visible">
      <Link className="text-white text-xl" href="/">
        GDB
      </Link>
      <Searchbar />
      <div>
        {/*<p>Gameslist</p>*/}
        <Link href="/login">Sign in</Link>
      </div>
    </div>
  );
}

export default NavBar;
