import React, { useContext, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../Context/ThemeContext";
import { Link } from "react-router-dom";
import axios from "axios";

const Navbar = ({ setArticles }) => {
  const { theme, setTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  const handleSearch = async (e) => {
    const search = e.target.value;
    if (!search) return;

    try {
      const res = await axios.get(
        `https://newsapi.org/v2/everything?q=${search}&apiKey=${import.meta.env.VITE_API_KEY}`
      );
      setArticles(res.data.articles);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      localStorage.setItem("theme", "light");
    }
  };

  const links = [
    "Business",
    "Entertainment",
    "General",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ];

  return (
    <div className="fixed w-full bg-white dark:bg-blue-900 z-10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to={"/"}>
          <div className="md:text-2xl text-lg font-bold text-blue-600 dark:text-gray-100 cursor-pointer">
            NewsApp
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <Link
              to={`/${link.toLowerCase()}`}
              key={link}
              className="text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Search and Theme Toggle */}
        <div className="flex items-center justify-center gap-4">
          <div className="relative bg-gray-200 p-2 rounded-lg">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              onChange={handleSearch}
              type="text"
              placeholder="Search news..."
              className="md:pl-10 pl-7 w-30 md:w-64 outline-none focus:outline-none bg-gray-200"
            />
          </div>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="bg-gray-200 dark:bg-blue-500 dark:text-gray-200 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-300 transition"
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden dark:text-gray-200"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          {links.map((link) => (
            <Link
              key={link}
              to={`/${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition"
            >
              {link}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
