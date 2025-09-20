import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
      <p className="text-lg mb-6">This is the home page built with Next.js 15 and Tailwind CSS.</p>
      <div className="flex gap-4">
        <a href="/about" className="text-blue-500 hover:underline">About</a>
        <a href="/contact" className="text-blue-500 hover:underline">Contact</a>
      </div>
    </div>
  );
};

export default Home;
