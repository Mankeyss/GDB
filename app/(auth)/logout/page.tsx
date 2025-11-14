"use client";
import axios from "axios";
import React, { useEffect } from "react";

function Logout() {
  useEffect(() => {
    async function logout() {
      const res = await axios.get("/api/auth/logout", {
        withCredentials: true,
      });
      if (res.data.redirect) {
        window.location.href = res.data.redirect;
      }
    }

    logout();
  }, []);
  return <div></div>;
}

export default Logout;
