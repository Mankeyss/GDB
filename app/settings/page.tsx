"use client";
import React, { useEffect } from "react";
import axios from "axios";
import handleUnauthorized from "@/util/frontend/unauthorized";

function Settings() {
  useEffect(() => {
    const RetrieveSettings = async () => {
      try {
        await axios.get("/api/settings", { withCredentials: true });
      } catch (e) {
        handleUnauthorized(e as { status: number }, window, "/settings");
      }
    };

    RetrieveSettings();
  }, []);

  return (
    <div>
      <p className="text-2xl">Account settings</p>
      <div className="flex flex-col gap-2 pl-2">
        <div>
          <p className="text-xl">Subtitle</p>
          <div className="flex items-center">
            <button>A</button>
            <button>B</button>
          </div>
        </div>
        <div>
          <p className="text-xl">Delete account</p>
          <div className="flex flex-col items-baseline">
            <p className="text-neutral-200">
              This action will delete your account. It will NOT be recoverable
              after deleting it.
            </p>
            <button className="border-2 px-3 py-2 rounded-full cursor-pointer bg-black text-white hover:bg-white hover:text-black transition-all duration-[250ms]">
              Delete account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
