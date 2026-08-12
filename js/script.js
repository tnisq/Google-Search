const searchForm =
    document.getElementById("searchForm");

const searchInput =
    document.getElementById("searchInput");

const clearBtn =
    document.getElementById("clearBtn");

const luckyBtn =
    document.getElementById("luckyBtn");

const focusBtn =
    document.getElementById("focusBtn");

const navSearch =
    document.getElementById("navSearch");

const searchStatus =
    document.getElementById("searchStatus");

const imageInput =
    document.getElementById("imageInput");

const imageSearchBtn =
    document.getElementById("imageSearchBtn");

const backToSearch =
    document.getElementById("backToSearch");

const nav =
    document.querySelector(".nav");

const progress =
    document.querySelector(".progress");

const cursorGlow =
    document.querySelector(".cursor-glow");


/* GOOGLE SEARCH */

function searchGoogle(query) {

    query = query.trim();

    if (!query) {

        searchStatus.textContent =
            "Please enter something to search.";

        searchInput.focus();

        return;
    }

    searchStatus.textContent =
        'Searching Google for "' +
        query +
        '"...';

    const googleURL =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    setTimeout(() => {

        window.open(
            googleURL,
            "_blank"
        );

    }, 450);
}


searchForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        searchGoogle(
            searchInput.value
        );

    }
);


/* CLEAR SEARCH */

clearBtn.addEventListener(
    "click",
    function() {

        searchInput.value = "";

        searchStatus.textContent = "";

        clearBtn.classList.remove(
            "active"
        );

        searchInput.focus();

    }
);


searchInput.addEventListener(
    "input",
    function() {

        if (this.value.trim() !== "") {

            clearBtn.classList.add(
                "active"
            );

        } else {

            clearBtn.classList.remove(
                "active"
            );

        }

    }
);


/* I'M FEELING LUCKY */

luckyBtn.addEventListener(
    "click",
    function() {

        const query =
            searchInput.value.trim();

        if (!query) {

            searchStatus.textContent =
                "Type something first.";

            searchInput.focus();

            return;
        }

        const luckyURL =
            "https://www.google.com/search?q=" +
            encodeURIComponent(query) +
            "&btnI=1";

        searchStatus.textContent =
            "Feeling lucky... ✨";

        setTimeout(() => {

            window.open(
                luckyURL,
                "_blank"
            );

        }, 450);

    }
);


/* FOCUS SEARCH */

focusBtn.addEventListener(
    "click",
    function() {

        searchInput.focus();

        searchInput.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }
);


/* NAV SEARCH BUTTON */

navSearch.addEventListener(
    "click",
    function() {

        searchInput.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        setTimeout(() => {

            searchInput.focus();

        }, 500);

    }
);


/* GOOGLE IMAGE SEARCH */

function searchImages(query) {

    query = query.trim();

    if (!query) {

        imageInput.focus();

        return;
    }

    const imageURL =
        "https://www.google.com/search?tbm=isch&q=" +
        encodeURIComponent(query);

    window.open(
        imageURL,
        "_blank"
    );
}


imageSearchBtn.addEventListener(
    "click",
    function() {

        searchImages(
            imageInput.value
        );

    }
);


imageInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            searchImages(
                imageInput.value
            );

        }

    }
);


/* GALLERY SEARCH */

const galleryCards =
    document.querySelectorAll(
        ".gallery-card"
    );

galleryCards.forEach(card => {

    card.addEventListener(
        "click",
        function() {

            const query =
                this.dataset.query;

            searchImages(query);

        }
    );

});


/* BACK TO SEARCH */

backToSearch.addEventListener(
    "click",
    function() {

        document
            .getElementById("home")
            .scrollIntoView({
                behavior: "smooth"
            });

        setTimeout(() => {

            searchInput.focus();

        }, 700);

    }
);


/* CURSOR GLOW */

document.addEventListener(
    "mousemove",
    function(event) {

        cursorGlow.style.left =
            event.clientX + "px";

        cursorGlow.style.top =
            event.clientY + "px";

    }
);


/* PARALLAX */

const parallaxElements =
    document.querySelectorAll(
        ".parallax"
    );

document.addEventListener(
    "mousemove",
    function(event) {

        const x =
            (window.innerWidth / 2 -
                event.clientX);

        const y =
            (window.innerHeight / 2 -
                event.clientY);

        parallaxElements.forEach(
            element => {

                const speed =
                    parseFloat(
                        element.dataset.speed
                    );

                element.style.transform =
                    `translate(${x * speed}px,
                    ${y * speed}px)`;

            }
        );

    }
);


/* 3D CARD TILT */

const tiltCards =
    document.querySelectorAll(
        ".tilt"
    );

tiltCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        function(event) {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                (y - centerY) / 15;

            const rotateY =
                (centerX - x) / 15;

            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        }
    );

    card.addEventListener(
        "mouseleave",
        function() {

            card.style.transform =
                "perspective(900px) rotateX(0) rotateY(0)";

        }
    );

});


/* SCROLL REVEAL */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );

const revealObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList
                            .add("visible");

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );

revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* NAVIGATION ON SCROLL */

window.addEventListener(
    "scroll",
    function() {

        if (window.scrollY > 50) {

            nav.classList.add(
                "scrolled"
            );

        } else {

            nav.classList.remove(
                "scrolled"
            );

        }

    }
);


/* SCROLL PROGRESS */

window.addEventListener(
    "scroll",
    function() {

        const scrollTop =
            window.scrollY;

        const documentHeight =
            document.documentElement
                .scrollHeight;

        const windowHeight =
            window.innerHeight;

        const scrollPercent =
            (
                scrollTop /
                (documentHeight -
                windowHeight)
            ) * 100;

        progress.style.width =
            scrollPercent + "%";

    }
);


/* MAGNETIC BUTTON */

const magneticButton =
    document.querySelector(
        ".magnetic"
    );

magneticButton.addEventListener(
    "mousemove",
    function(event) {

        const rect =
            this.getBoundingClientRect();

        const x =
            event.clientX -
            rect.left -
            rect.width / 2;

        const y =
            event.clientY -
            rect.top -
            rect.height / 2;

        this.style.transform =
            `translate(${x * 0.15}px,
            ${y * 0.15}px)`;

    }
);

magneticButton.addEventListener(
    "mouseleave",
    function() {

        this.style.transform =
            "translate(0,0)";

    }
);


/* "/" KEY = FOCUS SEARCH */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "/" &&
            document.activeElement.tagName !==
            "INPUT"
        ) {

            event.preventDefault();

            searchInput.focus();

        }

    }
);


/* ESCAPE = CLEAR SEARCH */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            searchInput.value = "";

            searchStatus.textContent = "";

            clearBtn.classList.remove(
                "active"
            );

        }

    }
);
