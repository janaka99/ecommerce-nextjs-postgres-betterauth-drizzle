import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-grow flex">
      {/* Left Side - Marketing Content */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-orange-400 via-orange-500 to-orange-600 p-12 flex-col justify-center items-center text-white relative overflow-hidden">
        <div className="max-w-md z-10">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Simplify
            <br />
            management with
            <br />
            <span className="relative inline-block">
              our dashboard.
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="8"
                viewBox="0 0 200 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 5.5C50 1.5 150 1.5 199 5.5"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="text-lg text-white/90">
            Simplify your e-commerce management with our user-friendly admin
            dashboard.
          </p>
        </div>

        {/* 3D Characters Illustration Placeholder */}
        <div className="mt-12 flex items-end gap-8 z-10">
          <div className="w-32 h-48 bg-white/10 rounded-full backdrop-blur-sm"></div>
          <div className="w-32 h-48 bg-white/10 rounded-full backdrop-blur-sm"></div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
