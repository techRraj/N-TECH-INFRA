import { useEffect, useState } from "react";
export function useTheme() {
    const [dark, setDark] = useState(() => {
        if (typeof window === "undefined")
            return false;
        const stored = localStorage.getItem("nti-theme");
        if (stored)
            return stored === "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });
    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", dark);
        localStorage.setItem("nti-theme", dark ? "dark" : "light");
    }, [dark]);
    return { dark, toggle: () => setDark((d) => !d) };
}
