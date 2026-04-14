import { useRecoilState } from "recoil";
import themeState from "./themeState";

function ThemeToggle() {
  const [theme, setTheme] = useRecoilState(themeState);

  const toggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return <button onClick={toggle}>Toggle Theme</button>;
}

export default ThemeToggle;