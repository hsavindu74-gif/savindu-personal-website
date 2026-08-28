
"use strict";

/*
=================================================
 SAVINDU PERSONAL WEBSITE

 Privacy-friendly JavaScript

 No:
 - Analytics
 - Tracking
 - Cookies
 - External libraries
 - Camera
 - Microphone
 - Location
 - Personal-data collection

 Only:
 - Theme preference
 - Mobile menu
 - Scroll animation
 - Current year
=================================================
*/


/* ==========================================
   ELEMENTS
========================================== */

const themeToggle =
    document.getElementById("themeToggle");

const themeIcon =
    document.getElementById("themeIcon");

const menuToggle =
    document.getElementById("menuToggle");

const mainNav =
    document.getElementById("mainNav");

const year =
    document.getElementById("year");



/* ==========================================
   THEME
========================================== */

const THEME_KEY =
    "savindu-theme";


function getSavedTheme() {

    try {

        const saved =
            localStorage.getItem(THEME_KEY);

        if (
            saved === "dark" ||
            saved === "light"
        ) {

            return saved;

        }

    } catch (error) {

        // Storage unavailable.
    }

    return null;
}



function getSystemTheme() {

    if (
        window.matchMedia &&
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches
    ) {

        return "dark";

    }

    return "light";
}



function setTheme(theme) {

    const dark =
        theme === "dark";


    document.body.classList.toggle(
        "dark",
        dark
    );


    if (themeIcon) {

        themeIcon.textContent =
            dark ? "☀" : "☾";

    }


    if (themeToggle) {

        themeToggle.setAttribute(
            "aria-pressed",
            String(dark)
        );


        themeToggle.setAttribute(
            "aria-label",
            dark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    }

}



function saveTheme(theme) {

    try {

        localStorage.setItem(
            THEME_KEY,
            theme
        );

    } catch (error) {

        // Website continues working.
    }

}



/* Initial theme */

const savedTheme =
    getSavedTheme();


setTheme(
    savedTheme || getSystemTheme()
);



/* Theme button */

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            const isDark =
                document.body.classList.contains(
                    "dark"
                );


            const nextTheme =
                isDark
                    ? "light"
                    : "dark";


            setTheme(nextTheme);

            saveTheme(nextTheme);

        }
    );

}



/* ==========================================
   MOBILE MENU
========================================== */

if (
    menuToggle &&
    mainNav
) {

    menuToggle.addEventListener(
        "click",
        () => {

            const opened =
                mainNav.classList.toggle(
                    "open"
                );


            menuToggle.setAttribute(
                "aria-expanded",
                String(opened)
            );


            menuToggle.setAttribute(
                "aria-label",
                opened
                    ? "Close menu"
                    : "Open menu"
            );


            menuToggle.textContent =
                opened ? "×" : "☰";

        }
    );



    /* Close menu after clicking a link */

    const links =
        mainNav.querySelectorAll("a");


    links.forEach(
        (link) => {

            link.addEventListener(
                "click",
                () => {

                    mainNav.classList.remove(
                        "open"
                    );


                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );


                    menuToggle.setAttribute(
                        "aria-label",
                        "Open menu"
                    );


                    menuToggle.textContent =
                        "☰";

                }
            );

        }
    );

}



/* ==========================================
   CURRENT YEAR
========================================== */

if (year) {

    year.textContent =
        new Date().getFullYear();

}



/* ==========================================
   SCROLL REVEAL
========================================== */

const revealItems =
    document.querySelectorAll(
        ".about-grid, .interest-card, .moment, .empty-moment"
    );


const reducedMotion =
    window.matchMedia &&
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;



if (
    !reducedMotion &&
    "IntersectionObserver" in window
) {

    revealItems.forEach(
        (item) => {

            item.classList.add(
                "reveal"
            );

        }
    );


    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    revealItems.forEach(
        (item) => {

            observer.observe(item);

        }
    );

} else {

    revealItems.forEach(
        (item) => {

            item.classList.add(
                "visible"
            );

        }
    );

}



/* ==========================================
   SYSTEM THEME CHANGE
========================================== */

if (window.matchMedia) {

    const systemTheme =
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        );


    systemTheme.addEventListener(
        "change",
        (event) => {

            /*
                Only follow the system when
                the user has not manually selected
                a theme.
            */

            if (!getSavedTheme()) {

                setTheme(
                    event.matches
                        ? "dark"
                        : "light"
                );

            }

        }
    );

}