import React from "react";
import Searchbar from "./searchbar";

function NavBar() {
  return (
    <div className="h-[50px] bg-neutral-800 flex items-center justify-between px-5 overflow-visible">
      <a className="text-white text-xl" href="/">
        GDB
      </a>
      <Searchbar />
      <div>
        {/*<p>Gameslist</p>*/}
        <a href="/login">Sign in</a>
      </div>
    </div>
  );
}

export default NavBar;
