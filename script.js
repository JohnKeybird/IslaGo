
/* =========================================
   ISLAGO! — MAIN JAVASCRIPT
========================================= */



/* =========================================
   LOADING SCREEN
   Shows only on the first visit per tab session.
========================================= */

const loaderScreen = document.getElementById("loaderScreen");
const mainContent = document.getElementById("mainContent");

const loadingProgress = document.querySelector(".loading-progress");
const loadingPercent = document.querySelector(".loading-percent");

const loaderAlreadyShown =
    sessionStorage.getItem("islagoLoaderShown") === "true";

let progress = 0;

if (loaderScreen && mainContent && loadingProgress && loadingPercent) {

    if (loaderAlreadyShown) {

        // Skip animation when returning to the landing page.
        loaderScreen.classList.add("loader-finished");
        mainContent.classList.add("show-content");

    } else {

        // Remember that the loader has started in this tab session.
        sessionStorage.setItem("islagoLoaderShown", "true");

        const loadingInterval = setInterval(() => {

            progress++;

            loadingProgress.style.width = `${progress}%`;
            loadingPercent.textContent = `${progress}%`;

            if (progress >= 100) {

                clearInterval(loadingInterval);

                setTimeout(() => {

                    loaderScreen.classList.add("loader-finished");

                    setTimeout(() => {
                        mainContent.classList.add("show-content");
                    }, 1000);

                }, 500);

            }

        }, 40);

    }

} else if (mainContent) {

    // Pages without a loading screen.
    mainContent.classList.add("show-content");

}



/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

function closeMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.classList.remove("menu-active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.classList.toggle("menu-active", isOpen);

    });

}


/* =========================================
   CLOSE MOBILE MENU
========================================= */

navItems.forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});

document.addEventListener("click", event => {

    if (!menuToggle || !navLinks) return;

    const clickedInsideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInsideMenu) {
        closeMobileMenu();
    }

});


/* =========================================
   ACTIVE NAVIGATION ON SCROLL
   Only needed on the landing page.
========================================= */

const trackedSections = document.querySelectorAll(
    ".archipelago-section, .info-section"
);

if ("IntersectionObserver" in window && trackedSections.length > 0) {

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const sectionId = entry.target.id;

                if (!sectionId) return;

                let activeTarget = `#${sectionId}`;

                if (sectionId === "home") {
                    activeTarget = "index.html";
                }

                navItems.forEach(link => {

                    const href = link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        href === activeTarget ||
                        href === `index.html${activeTarget}`
                    );

                });

            });

        },

        { threshold: 0.35 }

    );

    trackedSections.forEach(section => {
        sectionObserver.observe(section);
    });

}


/* =========================================
   ISLAND SHOWCASE ELEMENTS
========================================= */

const islandCards = document.querySelectorAll(".island-card");

const selectedIslandName =
    document.getElementById("selectedIslandName");

const selectedIslandLocation =
    document.getElementById("selectedIslandLocation");

const selectedIslandDescription =
    document.getElementById("selectedIslandDescription");


/* =========================================
   DEFAULT ISLAND
========================================= */

const defaultIsland = islandCards[0] || null;


/* =========================================
   UPDATE ISLAND DETAILS
========================================= */

function updateIslandDetails(card) {

    if (!card) return;

    if (selectedIslandName) {
        selectedIslandName.textContent =
            card.dataset.island.toUpperCase();
    }

    if (selectedIslandLocation) {
        selectedIslandLocation.textContent =
            card.dataset.location.toUpperCase();
    }

    if (selectedIslandDescription) {
        selectedIslandDescription.textContent =
            card.dataset.description;
    }

}


/* =========================================
   STOP ALL ISLAND VIDEOS
========================================= */

function stopAllIslandVideos() {

    islandCards.forEach(card => {

        const video = card.querySelector("video");

        if (video) {

            video.pause();

            try {
                video.currentTime = 0;
            } catch (error) {
                // Ignore media reset errors.
            }

        }

        card.classList.remove("playing");

    });

}


/* =========================================
   PLAY ISLAND VIDEO
========================================= */

function playIslandVideo(card) {

    if (!card) return;

    // Stop all other island videos first.
    stopAllIslandVideos();

    const video = card.querySelector("video");

    if (!video) return;

    const playPromise = video.play();

    if (playPromise !== undefined) {

        playPromise
            .then(() => {

                card.classList.add("playing");

            })
            .catch(() => {

                card.classList.remove("playing");

            });

    }

}


/* =========================================
   RESET ISLAND SHOWCASE
========================================= */

function resetIslandShowcase() {

    stopAllIslandVideos();

    // Restore the default island information.
    updateIslandDetails(defaultIsland);

}


/* =========================================
   ISLAND HOVER INTERACTION
========================================= */

islandCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        updateIslandDetails(card);

        playIslandVideo(card);

    });


    card.addEventListener("mouseleave", () => {

        // Only reset if focus is not still on this card.
        if (document.activeElement === card) return;

        resetIslandShowcase();

    });


    // Keyboard accessibility.
    card.addEventListener("focus", () => {

        updateIslandDetails(card);

        playIslandVideo(card);

    });


    card.addEventListener("blur", () => {

        resetIslandShowcase();

    });

});


/* =========================================
   INITIAL ISLAND DETAILS
========================================= */

if (defaultIsland) {

    updateIslandDetails(defaultIsland);

}


/* =========================================
   CLEANUP VIDEOS WHEN PAGE HIDES
========================================= */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        stopAllIslandVideos();

    }

});
