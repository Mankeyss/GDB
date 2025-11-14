"use client";
import React, { useRef } from "react";
import axios from "axios";

function Login() {
  const mailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);

  async function handleLogin() {
    if (!mailRef.current || !passwordRef.current) return;

    const mail = mailRef.current.value;
    const password = passwordRef.current.value;

    const res = await axios.post(
      "/api/auth/login",
      {
        mail: mail,
        password: password,
      },
      { withCredentials: true }
    );

    if (res.data.redirect) {
      window.location.href = res.data.redirect;
    }
  }

  return (
    <div className="h-full w-[100vw] flex justify-center pt-5">
      <div className="w-[50vw] h-[80vh] bg-neutral-800 rounded-md px-2 py-2 flex flex-col items-center justify-center">
        <p className="text-xl mt-[-50px] pb-10">Login</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          method="post"
          action={
            (process.env.NODE_ENV === "production"
              ? process.env.API_ENDPOINT
              : "http://localhost") + "/auth/login"
          }
          className="flex flex-col items-center justify-center gap-2"
        >
          <input
            placeholder="Mail"
            type="text"
            className="border-2 border-neutral-700 rounded-md pl-2 w-[200px] h-[35px]"
            name="mail"
            ref={mailRef}
          />
          <input
            placeholder="Password"
            type="password"
            className="border-2 border-neutral-700 rounded-md pl-2 w-[200px] h-[35px]"
            name="password"
            ref={passwordRef}
          />
          <button
            type="submit"
            className="border-2 border-white rounded-md px-5 cursor-pointer"
          >
            Log in
          </button>
        </form>
        <a href="/register" className="mt-5">
          Don&apos;t have an account?{" "}
          <span className="text-blue-400">Sign up</span>
        </a>
      </div>
    </div>
  );
}

export default Login;
