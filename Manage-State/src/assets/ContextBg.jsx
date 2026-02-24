import { createContext, useState } from "react";


export const ThemeContext =createContext();

export function ThemeProvider({children}){
    const [darkMode , setDarkMode] =useState(false);
    const toggleMode =()=>{
        setDarkMode(prev => !prev);
    };
    const themeColor= {
        background : darkMode ? "bg-white" : "bg-black",
        text: darkMode ? "text-black" : "text-white",
    };
    
    return (
        <ThemeContext.Provider value={{toggleMode , themeColor}}>
            {children}
        </ThemeContext.Provider>
    )
}