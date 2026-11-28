
document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // ELEMENTS
    // ==========================================

    const hero = document.querySelector(".ig-hero");
    const heroVideo = document.getElementById("heroVideo");

    const featureLocation = document.getElementById("featureLocation");
    const featureName = document.getElementById("featureName");
    const featureDescription = document.getElementById("featureDescription");
    const featureCount = document.getElementById("featureCount");

    const destinationList = document.getElementById("destinationList");
    const destinationArea = document.getElementById("destinations");
    const heroCopy = document.querySelector(".ig-experience-copy");

    if (!hero || !heroVideo || !destinationList || !destinationArea) {
        console.error("IslaGo destination showcase elements are missing.");
        return;
    }

    // ==========================================
    // SETTINGS
    // ==========================================

    const AUTO_SLIDE_INTERVAL = 9000;
    const VIDEO_CROSSFADE_DURATION = 1100;
    const CARD_EXPANSION_DURATION = 1050;
    const CARD_REORDER_DURATION = 650;
    const TEXT_ANIMATION_DURATION = 800;
    const VIDEO_LOAD_TIMEOUT = 20000;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let autoSlideTimer = null;
    let isChangingDestination = false;
    let isPageVisible = !document.hidden;
    let isCarouselHovered = false;
    let activeVideo = heroVideo;

    // ==========================================
    // VIDEO INITIALIZATION
    // ==========================================

    heroVideo.autoplay = true;
    heroVideo.muted = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;
    heroVideo.preload = "auto";

    heroVideo.dataset.destinationVideo =
        heroVideo.getAttribute("src") || "";

    function playVideo(video) {
        if (!video || !isPageVisible) return;

        video.muted = true;

        const playPromise = video.play();

        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
                // Browser autoplay restrictions are handled gracefully.
            });
        }
    }

    // ==========================================
    // DESTINATION HELPERS
    // ==========================================

    function getCards() {
        return Array.from(
            destinationList.querySelectorAll(".ig-destination-card")
        );
    }

    function getDestinationData(card) {
        return {
            name: card.dataset.name || "",
            location: card.dataset.location || "",
            description: card.dataset.description || "",
            video: card.dataset.video || "",
            image: card.dataset.image || ""
        };
    }

    function updateDestinationText(card) {
        const data = getDestinationData(card);

        const cardNumber =
            card.querySelector(".ig-card-number")?.textContent.trim() || "01";

        if (featureLocation) {
            featureLocation.textContent = data.location;
        }

        if (featureName) {
            featureName.textContent = data.name;
        }

        if (featureDescription) {
            featureDescription.textContent = data.description;
        }

        if (featureCount) {
            featureCount.textContent = `${cardNumber} / 07`;
        }
    }

    function setActiveCard(selectedCard) {
        getCards().forEach(card => {
            const isActive = card === selectedCard;

            card.classList.toggle("active", isActive);
            card.setAttribute("aria-pressed", String(isActive));
        });
    }

    // ==========================================
    // TEXT ANIMATION
    // ==========================================

    function animateDestinationText() {
        if (!heroCopy || prefersReducedMotion) return;

        heroCopy.classList.remove("is-changing");
        void heroCopy.offsetWidth;
        heroCopy.classList.add("is-changing");

        window.setTimeout(() => {
            heroCopy.classList.remove("is-changing");
        }, TEXT_ANIMATION_DURATION);
    }

    // ==========================================
    // FULL-SCREEN DESTINATION EXPANSION
    // ==========================================

    function animateSelectedCardToHero(card) {
        if (prefersReducedMotion) {
            return Promise.resolve();
        }

        const cardRect = card.getBoundingClientRect();
        const heroRect = hero.getBoundingClientRect();

        const startTop = cardRect.top - heroRect.top;
        const startLeft = cardRect.left - heroRect.left;

        const clone = document.createElement("div");

        clone.className = "ig-expansion-clone";
        clone.innerHTML = card.innerHTML;
        clone.setAttribute("aria-hidden", "true");

        clone.style.top = `${startTop}px`;
        clone.style.left = `${startLeft}px`;
        clone.style.width = `${cardRect.width}px`;
        clone.style.height = `${cardRect.height}px`;
        clone.style.borderRadius = getComputedStyle(card).borderRadius;

        hero.appendChild(clone);

        const animation = clone.animate(
            [
                {
                    top: `${startTop}px`,
                    left: `${startLeft}px`,
                    width: `${cardRect.width}px`,
                    height: `${cardRect.height}px`,
                    borderRadius: getComputedStyle(card).borderRadius,
                    opacity: 1,
                    offset: 0
                },
                {
                    top: "0px",
                    left: "0px",
                    width: `${hero.clientWidth}px`,
                    height: `${hero.clientHeight}px`,
                    borderRadius: "0px",
                    opacity: 1,
                    offset: 0.76
                },
                {
                    top: "0px",
                    left: "0px",
                    width: `${hero.clientWidth}px`,
                    height: `${hero.clientHeight}px`,
                    borderRadius: "0px",
                    opacity: 0,
                    offset: 1
                }
            ],
            {
                duration: CARD_EXPANSION_DURATION,
                easing: "cubic-bezier(.22, 1, .36, 1)",
                fill: "forwards"
            }
        );

        return animation.finished
            .catch(() => {})
            .finally(() => {
                clone.remove();
            });
    }

    // ==========================================
    // VIDEO LOADING
    // ==========================================

    function waitForVideo(video) {
        return new Promise((resolve, reject) => {
            if (video.readyState >= 2) {
                resolve();
                return;
            }

            let finished = false;

            const timeout = window.setTimeout(() => {
                finish(new Error("Destination video loading timed out."));
            }, VIDEO_LOAD_TIMEOUT);

            function cleanup() {
                window.clearTimeout(timeout);
                video.removeEventListener("loadeddata", onReady);
                video.removeEventListener("error", onError);
            }

            function finish(error) {
                if (finished) return;
                finished = true;
                cleanup();

                if (error) reject(error);
                else resolve();
            }

            function onReady() {
                finish();
            }

            function onError() {
                finish(new Error("Unable to load destination video."));
            }

            video.addEventListener("loadeddata", onReady, { once: true });
            video.addEventListener("error", onError, { once: true });
        });
    }

    // ==========================================
    // BACKGROUND VIDEO CROSSFADE
    // ==========================================

    async function changeBackgroundVideo(videoPath, onTransitionStart) {
        let transitionPromise = null;

        function startVisualTransition() {
            if (!transitionPromise) {
                transitionPromise = Promise.resolve(
                    onTransitionStart ? onTransitionStart() : undefined
                );
            }

            return transitionPromise;
        }

        if (!videoPath) {
            await startVisualTransition();
            return;
        }

        // Same video: still perform the card expansion.
        if (activeVideo.dataset.destinationVideo === videoPath) {
            await startVisualTransition();
            playVideo(activeVideo);
            return;
        }

        const nextVideo = activeVideo.cloneNode(false);

        nextVideo.removeAttribute("id");

        // Prevent the clone from inheriting the previous video's source.
        nextVideo.removeAttribute("src");

        nextVideo.classList.add("ig-video-layer");

        nextVideo.autoplay = true;
        nextVideo.muted = true;
        nextVideo.loop = true;
        nextVideo.playsInline = true;
        nextVideo.preload = "auto";

        nextVideo.dataset.destinationVideo = videoPath;

        nextVideo.style.opacity = "0";
        nextVideo.style.transition =
            `opacity ${VIDEO_CROSSFADE_DURATION}ms cubic-bezier(.22, 1, .36, 1)`;

        // Assign the correct video before adding it to the page.
        nextVideo.src = videoPath;

        hero.appendChild(nextVideo);
        nextVideo.load();

        try {
            // Do not disturb the current video while the next one loads.
            await waitForVideo(nextVideo);

            nextVideo.currentTime = 0;

            if (isPageVisible) {
                const playPromise = nextVideo.play();

                if (playPromise && typeof playPromise.then === "function") {
                    await playPromise;
                }
            }

            // Start the card expansion and video crossfade together.
            const visualTransition = startVisualTransition();

            if (prefersReducedMotion) {
                await visualTransition;

                activeVideo.pause();
                activeVideo.remove();

                nextVideo.style.opacity = "1";
                activeVideo = nextVideo;
                return;
            }

            requestAnimationFrame(() => {
                nextVideo.style.opacity = "1";
                activeVideo.style.opacity = "0";
            });

            await Promise.all([
                visualTransition,
                new Promise(resolve => {
                    window.setTimeout(
                        resolve,
                        VIDEO_CROSSFADE_DURATION + 80
                    );
                })
            ]);

            activeVideo.pause();
            activeVideo.remove();

            activeVideo = nextVideo;
            activeVideo.style.opacity = "1";

        } catch (error) {
            console.error(error);

            // If loading fails, still show the selected-card transition.
            try {
                await startVisualTransition();
            } catch (transitionError) {
                console.error(transitionError);
            }

            nextVideo.pause();
            nextVideo.remove();

            // Preserve the previous background.
            activeVideo.style.opacity = "1";
        }
    }

    // ==========================================
    // INFINITE CAROUSEL
    // ==========================================

    function getCardPositions() {
        const positions = new Map();

        getCards().forEach(card => {
            positions.set(card, card.getBoundingClientRect());
        });

        return positions;
    }

    function rotateCarouselTo(selectedCard) {
        const cards = getCards();
        const selectedIndex = cards.indexOf(selectedCard);

        if (selectedIndex <= 0) return null;

        const previousPositions = getCardPositions();
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < selectedIndex; i++) {
            fragment.appendChild(cards[i]);
        }

        destinationList.appendChild(fragment);

        return previousPositions;
    }


    function animateCardReordering(previousPositions) {
        if (!previousPositions || prefersReducedMotion) return;

        getCards().forEach(card => {
            const previous = previousPositions.get(card);
            if (!previous) return;

            const current = card.getBoundingClientRect();

            const deltaX = previous.left - current.left;
            const deltaY = previous.top - current.top;

            if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) return;

            // Skip cards that wrap across the entire carousel.
            // This prevents the sudden flying movement.
            if (Math.abs(deltaX) > current.width * 1.5) {
                return;
            }

            card.animate(
                [
                    {
                        transform: `translate(${deltaX}px, ${deltaY}px)`
                    },
                    {
                        transform: "translate(0, 0)"
                    }
                ],
                {
                    duration: CARD_REORDER_DURATION,
                    easing: "cubic-bezier(0.4, 0, 0.2, 1)"
                }
            );
        });
    }


    // ==========================================
    // DESTINATION ACTIVATION
    // ==========================================

    async function activateDestination(card) {
        if (isChangingDestination || !card) return;

        isChangingDestination = true;
        stopAutoSlide();

        const data = getDestinationData(card);

        try {
            await changeBackgroundVideo(data.video, () => {
                updateDestinationText(card);
                animateDestinationText();

                return animateSelectedCardToHero(card);
            });

            // Move the selected card to the beginning after expansion.
            const previousPositions = rotateCarouselTo(card);

            setActiveCard(card);

            if (previousPositions) {
                requestAnimationFrame(() => {
                    animateCardReordering(previousPositions);
                });
            }

        } catch (error) {
            console.error("Destination switch failed:", error);

            updateDestinationText(card);
            setActiveCard(card);
        } finally {
            isChangingDestination = false;
            startAutoSlide();
        }
    }

    // ==========================================
    // CARD CLICK EVENTS
    // ==========================================

    destinationList.addEventListener("click", event => {
        const card = event.target.closest(".ig-destination-card");

        if (!card || !destinationList.contains(card)) return;
        if (card.classList.contains("active")) return;

        activateDestination(card);
    });

    // ==========================================
    // AUTOMATIC CAROUSEL
    // ==========================================

    function startAutoSlide() {
        stopAutoSlide();

        if (
            !isPageVisible ||
            isCarouselHovered ||
            prefersReducedMotion ||
            document.hidden
        ) {
            return;
        }

        autoSlideTimer = window.setTimeout(() => {
            if (isChangingDestination) return;

            const cards = getCards();

            if (cards.length < 2) return;

            // The active card is always first.
            activateDestination(cards[1]);

        }, AUTO_SLIDE_INTERVAL);
    }

    function stopAutoSlide() {
        if (autoSlideTimer !== null) {
            window.clearTimeout(autoSlideTimer);
            autoSlideTimer = null;
        }
    }

    // ==========================================
    // PAUSE WHEN USER INTERACTS
    // ==========================================

    destinationArea.addEventListener("mouseenter", () => {
        isCarouselHovered = true;
        stopAutoSlide();
    });

    destinationArea.addEventListener("mouseleave", () => {
        isCarouselHovered = false;
        startAutoSlide();
    });

    destinationArea.addEventListener("focusin", () => {
        stopAutoSlide();
    });

    destinationArea.addEventListener("focusout", () => {
        window.setTimeout(() => {
            if (!destinationArea.contains(document.activeElement)) {
                startAutoSlide();
            }
        }, 100);
    });

    // ==========================================
    // PAGE VISIBILITY
    // ==========================================

    document.addEventListener("visibilitychange", () => {
        isPageVisible = !document.hidden;

        if (!isPageVisible) {
            stopAutoSlide();
            activeVideo.pause();
        } else {
            playVideo(activeVideo);
            startAutoSlide();
        }
    });

    // ==========================================
    // INITIALIZE
    // ==========================================

    const initialCard = getCards()[0];

    if (initialCard) {
        setActiveCard(initialCard);
        updateDestinationText(initialCard);
    }

    heroVideo.style.opacity = "1";

    playVideo(heroVideo);
    startAutoSlide();
});
