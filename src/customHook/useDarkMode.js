import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode } from "../features/darkMod/darkModeSlice";

const useDarkMode = () => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.darkMode);

  const toggleMode = () => {
    dispatch(toggleDarkMode());
  };

  const textColor = darkMode ? "text-color-light" : "text-color-dark";
  const bgColor = darkMode ? "bg-theme-dark" : "bg-theme-light";

  return { toggleMode, textColor, bgColor };
};

export default useDarkMode;
