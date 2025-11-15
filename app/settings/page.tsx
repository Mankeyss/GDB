import React from "react";

function Settings() {
  return (
    <div>
      <p className="text-2xl">Account settings</p>
      <div className="flex flex-col gap-2 pl-2">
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
