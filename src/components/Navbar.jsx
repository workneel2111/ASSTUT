import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-green-600">
          LOGO
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 items-center">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">About</li>
          <li className="cursor-pointer">Services</li>
          <li className="cursor-pointer">Contact</li>

          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Create Account
          </button>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-3xl"
          onClick={() => setIsOpen(true)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile & Tablet Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-green-600 z-50 flex flex-col">
          {/* Close Button */}
          <div className="flex justify-end p-6">
            <button
              className="text-white text-4xl"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          {/* Tablet Layout */}
          <div className="hidden md:flex lg:hidden justify-center gap-8 text-white text-xl mt-20">
            <p>Home</p>
            <p>About</p>
            <p>Services</p>
            <p>Contact</p>
            <button className="bg-white text-green-600 px-4 py-2 rounded">
              Create Account
            </button>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden flex flex-col flex-1 justify-center items-center text-white text-2xl gap-8">
            <p>Home</p>
            <p>About</p>
            <p>Services</p>
            <p>Contact</p>
          </div>

          <div className="md:hidden pb-10 flex justify-center">
            <button className="bg-white text-green-600 px-6 py-3 rounded text-lg">
              Create Account
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;