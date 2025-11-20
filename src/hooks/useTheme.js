import { useEffect, useState } from "react";

export default function useTheme() {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        if (theme === "dark") {
            document.body.classList.add('dark-theme');
        }
        else {
            document.body.classList.remove("dark-theme");
        }
    }, [theme])

    return [theme, setTheme];
}