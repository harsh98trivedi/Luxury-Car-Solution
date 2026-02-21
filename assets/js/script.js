/* Animation System Script v1.0 */
let triggerHeroEntrance; // Global reference for preloader

document.addEventListener("DOMContentLoaded", () => {
    
    /* 0. Preloader Logic */
    document.body.classList.add("loading");
    
    const preloader = document.querySelector(".preloader");
    const loaderLine = document.querySelector(".loader-line");
    
    if (preloader && loaderLine) {
        // Start the line animation immediately
        gsap.to(loaderLine, {
            x: "-20%", // Initial fast progress
            duration: 0.8,
            ease: "power2.out"
        });

        window.addEventListener("load", () => {
            const tl = gsap.timeline();
            tl.to(loaderLine, {
                x: "0%",
                duration: 0.5,
                ease: "power2.inOut"
            });
            tl.to(preloader, {
                y: "-100%",
                duration: 1.2,
                ease: "expo.inOut",
                onComplete: () => {
                    document.body.classList.remove("loading");
                    preloader.style.display = "none";
                    if (typeof triggerHeroEntrance === "function") {
                        triggerHeroEntrance();
                    }
                }
            });
        });
    } else {
        // Failsafe if preloader doesn't exist
        document.body.classList.remove("loading");
    }

    // Load Header and Footer Components
    Promise.all([
        fetch('assets/components/header.html').then(res => res.ok ? res.text() : ""),
        fetch('assets/components/footer.html').then(res => res.ok ? res.text() : "")
    ]).then(([headerHtml, footerHtml]) => {
        const headerPlace = document.getElementById('header-placeholder');
        const footerPlace = document.getElementById('footer-placeholder');
        
        if (headerPlace) headerPlace.innerHTML = headerHtml;
        if (footerPlace) footerPlace.innerHTML = footerHtml;

        highlightActiveLink();
        initApp();
    }).catch(() => {
        initApp();
    });

});

triggerHeroEntrance = function() {
    const heroLabel = document.querySelector(".hero-content .label-accent");
    const heroTitle = document.querySelector(".hero h1");
    const heroSubtitle = document.querySelector(".hero p");
    const heroBtns = document.querySelector(".hero-btn-group");

    if (heroLabel) {
        gsap.from(".reveal-label", {
            y: "110%",
            duration: 0.3,
            stagger: 0.02,
            ease: "expo.out"
        });
    }

    if (heroTitle) {
        gsap.from(".reveal-word", {
            y: "110%",
            duration: 0.6,
            stagger: 0.05,
            ease: "expo.out",
            delay: 0.2
        });
    }

    if (heroSubtitle) {
        gsap.to(heroSubtitle, { 
            opacity: 1, 
            y: 0,
            duration: 0.6, 
            ease: "power3.out", 
            delay: 0.5 
        });
    }

    if (heroBtns) {
        gsap.to(heroBtns, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out", 
            delay: 0.7
        });
    }
};

function highlightActiveLink() {
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html";
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        if (link.getAttribute('href') === page) {
            link.style.color = '#C6A45C';
            link.style.opacity = '1';
        }
    });
}

function initMobileMenu() {
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu-overlay");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");
    let isMenuOpen = false;

    if (menuToggle && mobileMenu) {
        // Initial State
        gsap.set(mobileMenu, { y: "-100%", opacity: 0, display: "none" });

        menuToggle.addEventListener("click", () => {
            isMenuOpen = !isMenuOpen;
            if (isMenuOpen) {
                menuToggle.classList.add("is-active");
                document.body.style.overflow = "hidden";
                gsap.set(mobileMenu, { display: "flex", opacity: 0 });
                gsap.to(mobileMenu, { 
                    y: 0, 
                    opacity: 1, 
                    duration: 0.4, 
                    ease: "power2.out" 
                });
                // Simple entrance for links without hiding them by default
                gsap.fromTo(mobileLinks, 
                    { y: 20, opacity: 0 }, 
                    { y: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: "power2.out", delay: 0.1 }
                );
            } else {
                menuToggle.classList.remove("is-active");
                document.body.style.overflow = "auto";
                gsap.to(mobileMenu, { 
                    opacity: 0, 
                    duration: 0.3, 
                    ease: "power2.in",
                    onComplete: () => {
                        gsap.set(mobileMenu, { display: "none", y: "-100%" });
                    }
                });
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener("click", () => {
                isMenuOpen = false;
                menuToggle.classList.remove("is-active");
                document.body.style.overflow = "auto";
                gsap.to(mobileMenu, { 
                    opacity: 0, 
                    duration: 0.3, 
                    onComplete: () => {
                        gsap.set(mobileMenu, { display: "none", y: "-100%" });
                    }
                });
            });
        });
    }
}

function initApp() {
    gsap.registerPlugin(ScrollTrigger);

    /* 1. Navbar Scroll Effect */
    const header = document.querySelector(".site-header");
    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
                gsap.to(header, { backgroundColor: "rgba(11, 11, 11, 0.95)", duration: 0.3 });
            } else {
                header.classList.remove("scrolled");
                gsap.to(header, { backgroundColor: "transparent", duration: 0.3 });
            }
        });
    }

    // Initialize Mobile Menu
    initMobileMenu(); 

    /* 3. Hero Text Reveal Setup */
    const heroLabel = document.querySelector(".hero-content .label-accent");
    const heroTitle = document.querySelector(".hero h1");
    const heroSubtitle = document.querySelector(".hero p");
    const heroBtns = document.querySelector(".hero-btn-group");

    if (heroLabel) {
        const text = heroLabel.textContent;
        heroLabel.textContent = "";
        text.split(" ").forEach(word => {
            const wrapper = document.createElement("span");
            wrapper.className = "reveal-wrapper";
            const wordSpan = document.createElement("span");
            wordSpan.textContent = word;
            wordSpan.className = "reveal-label";
            wrapper.appendChild(wordSpan);
            heroLabel.appendChild(wrapper);
            heroLabel.appendChild(document.createTextNode(" "));
        });
    }

    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = "";
        text.split(" ").forEach(word => {
            const wrapper = document.createElement("span");
            wrapper.className = "reveal-wrapper";
            const wordSpan = document.createElement("span");
            wordSpan.textContent = word;
            wordSpan.className = "reveal-word";
            wrapper.appendChild(wordSpan);
            heroTitle.appendChild(wrapper);
            heroTitle.appendChild(document.createTextNode(" "));
        });
    }

    if (heroSubtitle) gsap.set(heroSubtitle, { opacity: 0, y: 15 });
    if (heroBtns) gsap.set(heroBtns, { opacity: 0, y: 10 });

    /* 4. Shery.js Immersive Effects (Desktop Only) */
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    if (typeof Shery !== 'undefined' && !isMobile) {
        Shery.mouseFollower({
            skew: true,
            debug: false,
            ease: "cubic-bezier(0.23, 1, 0.320, 1)",
            duration: 0.4,
        });

        Shery.makeMagnet(".brand-logo, .nav-link, .mobile-nav-link, .site-footer a, .btn, .menu-toggle", {
            ease: "cubic-bezier(0.23, 1, 0.320, 1)",
            duration: 0.5,
        });

        Shery.textAnimate(".label-accent:not(.hero-content .label-accent)", {
            style: 1,
            y: 10,
            delay: 0.1,
            duration: 0.5,
            ease: "cubic-bezier(0.23, 1, 0.320, 1)",
        });
    }

    /* 5. Fleet Display (Dynamic) */
    const fleetData = [
        { name: "Mercedes S-Class", type: "First Class", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2070", description: "The pinnacle of executive travel. Maximum comfort for 2-3 passengers." },
        { name: "Cadillac Escalade", type: "Executive SUV", image: "https://upload.wikimedia.org/wikipedia/commons/6/63/2021_Cadillac_Escalade_ESV%2C_front_6.2.21.jpg", description: "Spacious luxury for groups up to 6. Ideal for roadshows and airport transfers." },
        { name: "Mercedes Sprinter", type: "Luxe Van", image: "https://thejetliner.com/jetliner-exterior-austin.png", description: "The ultimate group travel. Reclining seats and private cabin feel for 13 max." },
        { name: "Mercedes EQS", type: "Electric Luxury", image: "https://www.mercedes-benz.at/content/austria/projects/at-hub/at/passengercars/models/mercedes-eq/eqs/sedan/v297/mercedes-maybach-eqs-sedan/_jcr_content/root/responsivegrid/tabs/tabitem/flex_media_gallery_c/flex_media_gallery_c_item_1679057530/image.coreimg.95.1280.jpeg/1682333010530/mercedes-maybach-eqs-680-exterior-suv-z296-1280x720-04-2023.jpeg", description: "Sustainable luxury without compromise. Silent, zero-emissions travel." }
    ];

    function renderFleet(data) {
        const fleetContainer = document.getElementById("dynamic-fleet-list");
        if (!fleetContainer) return;
        fleetContainer.innerHTML = data.map(car => `
            <div class="fleet-list-item" data-image="${car.image}">
                <div class="fli-name">${car.name}</div>
                <div class="fli-meta">
                    <span>${car.type}</span>
                    <p>${car.description}</p>
                </div>
            </div>
        `).join("");
        setupFleetCursorReveal();
    }

    async function initFleet() {
        if (!document.getElementById("dynamic-fleet-list")) return;
        try {
            const response = await fetch("data/fleet.json");
            if (response.ok) {
                const data = await response.json();
                renderFleet(data.fleet);
            } else {
                renderFleet(fleetData);
            }
        } catch (err) {
            renderFleet(fleetData);
        }
    }

    initFleet();

    function setupFleetCursorReveal() {
        const follower = document.querySelector(".fleet-cursor-follower");
        const followerImg = follower?.querySelector("img");
        const section = document.querySelector(".fleet-list-section");
        const items = document.querySelectorAll(".fleet-list-item");

        if (!follower || !section) return;

        let mouseX = 0;
        let mouseY = 0;

        const updateFollower = () => {
            gsap.to(follower, { x: mouseX, y: mouseY, duration: 0.3, ease: "power2.out" });
        };

        const hideFollower = () => {
            gsap.killTweensOf(follower);
            gsap.to(follower, { opacity: 0, visibility: "hidden", scale: 0.6, duration: 0.3, ease: "power3.in" });
        };

        const showFollower = () => {
            gsap.killTweensOf(follower);
            gsap.to(follower, { opacity: 1, visibility: "visible", scale: 1, duration: 0.4, ease: "power3.out" });
        };

        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            updateFollower();
        });

        window.addEventListener("scroll", () => updateFollower(), { passive: true });

        section.addEventListener("mouseleave", hideFollower);

        items.forEach(item => {
            item.addEventListener("mouseenter", () => {
                const imgUrl = item.getAttribute("data-image");
                if (followerImg && followerImg.src !== imgUrl) followerImg.src = imgUrl;
                showFollower();
            });
            item.addEventListener("mouseleave", hideFollower);
        });
    }

    /* 6. Client Stories Carousel */
    function initStoryCarousel() {
        if (typeof Swiper === 'undefined') return;
        const swiper = new Swiper('.stories-carousel-wrapper', {
            slidesPerView: 1,
            loop: true,
            speed: 1000,
            autoplay: { delay: 6000, disableOnInteraction: false },
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.story-next', prevEl: '.story-prev' },
            effect: 'fade',
            fadeEffect: { crossFade: true },
            observer: true,
            observeParents: true,
            watchOverflow: true
        });
        setTimeout(() => swiper.update(), 100);
    }

    initStoryCarousel();

    /* 7. General Scroll Reveals */
    const reveals = document.querySelectorAll(".grid-2, .grid-3, .fleet-gallery-grid, .footer-grid, .section h2, .section .label-accent, .hs-header, .fleet-card");
    reveals.forEach(el => {
        if (el.closest('.hero')) return;
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    /* 8. Form Handling */
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            setTimeout(() => {
                alert('Thank you! Your request has been received.');
                btn.textContent = originalText;
                form.reset();
            }, 1500);
        });
    });
}
