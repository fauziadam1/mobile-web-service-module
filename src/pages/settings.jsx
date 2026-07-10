import { useEffect, useState } from "react";
import axios from "axios";

export default function Settings() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "system",
  );
  const [Cats, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(
    () => JSON.parse(localStorage.getItem("categories")) || [],
  );

  const fetchCats = async () => {
    try {
      const res = await axios.get("http://localhost:5555/api/categories");
      console.log(res.data);
      setCategories(res.data.categories);
    } catch (error) {
      alert(error);
    }
  };

  useEffect(() => {
    localStorage.setItem("theme", theme);

    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const isDark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.classList.toggle("light", !isDark);
    };

    applyTheme();

    if (theme === "system") {
      media.addEventListener("change", applyTheme);
      return () => media.removeEventListener("change", applyTheme);
    }
  }, [theme]);

  useEffect(() => {
    fetchCats();
  }, []);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(selectedCategories));
  }, [selectedCategories]);

  return (
    <>
      <h2>Theme</h2>
      <div className="buttons">
        <button
          onClick={() => setTheme("dark")}
          className={`button-setting ${theme === "dark" && "selected"}`}
        >
          Dark
        </button>
        <button
          onClick={() => setTheme("light")}
          className={`button-setting ${theme === "light" && "selected"}`}
        >
          Light
        </button>
        <button
          onClick={() => setTheme("system")}
          className={`button-setting ${theme === "system" && "selected"}`}
        >
          Follow System
        </button>
      </div>
      <br />
      <h2>Category Preference</h2>
      <div className="buttons">
        {Cats.map((category, index) => {
          const isSelected = selectedCategories.includes(category.slug);

          return (
            <button
              key={index}
              className={`button-setting ${isSelected ? "selected" : ""}`}
              onClick={() => {
                setSelectedCategories((prev) =>
                  isSelected
                    ? prev.filter((slug) => slug !== category.slug)
                    : [...prev, category.slug],
                );
              }}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </>
  );
}
