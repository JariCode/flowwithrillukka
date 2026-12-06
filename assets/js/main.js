'use strict';
/*
 * Main script for the portfolio page.
 * Video data comes from videos.js (VIDEOS and CATEGORIES).
 * Everything is built with the DOM API (createElement / textContent),
 * never with innerHTML, so the data can never inject markup.
 */
/* ==========================================================
   Helpers
   ========================================================== */
// Creates an element with an optional class and text
function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
        element.className = className;
    }
    if (text) {
        element.textContent = text;
    }
    return element;
}
// Turns 1 into "01"
function twoDigits(number) {
    return String(number).padStart(2, '0');
}
// True if the user has turned off animations
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
// Closes a dialog when the dark area outside it is clicked
function closeOnBackdropClick(dialog) {
    dialog.addEventListener('click', function (event) {
        if (event.target !== dialog) {
            return;
        }
        const box = dialog.getBoundingClientRect();
        const inside =
            event.clientX >= box.left &&
            event.clientX <= box.right &&
            event.clientY >= box.top &&
            event.clientY <= box.bottom;
        if (!inside) {
            dialog.close();
        }
    });
}
/* ==========================================================
   Mobile menu
   ========================================================== */
const menuButton = document.querySelector('.menu-button');
const mainNav = document.getElementById('paavalikko');
const desktopQuery = window.matchMedia('(min-width: 900px)');
function setMenuOpen(open) {
    mainNav.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Sulje valikko' : 'Avaa valikko');
    menuButton.textContent = open ? '✕' : '☰';
}
menuButton.addEventListener('click', function () {
    setMenuOpen(!mainNav.classList.contains('is-open'));
});
// Close the menu when a link is chosen
mainNav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
        setMenuOpen(false);
    }
});
// Close the menu with the Esc key and move focus back to the button
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuButton.focus();
    }
});
// Close the menu if the screen grows to desktop size
desktopQuery.addEventListener('change', function () {
    if (desktopQuery.matches) {
        setMenuOpen(false);
    }
});
/* ==========================================================
   Works: filters, carousel and video player
   ========================================================== */
const worksSection = document.getElementById('tyot');
const worksInfo = document.querySelector('.works-info');
const carousel = document.querySelector('.carousel');
const counter = document.querySelector('.works-info .count');
const autoplayButton = document.getElementById('video-autoplay');
const videoCount = document.getElementById('video-count');
const filters = document.getElementById('video-filters');
const counterCurrent = document.getElementById('video-current');
const counterTotal = document.getElementById('video-total');
const infoBrand = document.getElementById('video-brand');
const infoProduct = document.getElementById('video-product');
const infoCategory = document.getElementById('video-category');
const prevButton = document.getElementById('video-prev');
const nextButton = document.getElementById('video-next');
const watchButton = document.getElementById('video-watch');
const track = document.getElementById('video-track');
const progress = document.getElementById('video-progress');
const player = document.getElementById('video-player');
const playerClose = document.getElementById('video-player-close');
const playerMedia = document.getElementById('video-player-media');
const playerNumber = document.getElementById('video-player-number');
const playerTitle = document.getElementById('video-player-title');
const playerProduct = document.getElementById('video-player-product');
// Videos shown with the current filter, and the selected one
let visibleVideos = VIDEOS;
let currentIndex = 0;
// One card in the carousel
function buildCard(video, index) {
    const item = createElement('li', 'video-card');
    const button = createElement('button', 'video-card-button');
    button.type = 'button';
    // First frame of the video; the card text already tells what it is.
    // Without a video file the card shows an empty dark box of the same size.
    let media;
    if (video.video) {
        media = createElement('video', 'video-card-media');
        media.muted = true;
        media.playsInline = true;
        media.preload = 'metadata';
        // #t=0.1 makes browsers (also iOS Safari) show the first frame
        media.src = video.video + '#t=0.1';
    } else {
        media = createElement('span', 'video-card-media');
    }
    media.setAttribute('aria-hidden', 'true');
    const text = createElement('span', 'video-card-text');
    text.append(createElement('span', 'video-card-number', twoDigits(VIDEOS.indexOf(video) + 1)));
    text.append(createElement('span', 'video-card-title', video.brand));
    text.append(createElement('span', 'video-card-product', video.product));
    button.append(media, text);
    // Clicking a card selects it and opens the player
    button.addEventListener('click', function () {
        stopAutoplay();
        setCurrent(index);
        openPlayer();
    });
    item.append(button);
    return item;
}
// Builds all cards for the current filter
function renderCards() {
    track.replaceChildren(...visibleVideos.map(buildCard));
    track.scrollLeft = 0;
    counterTotal.textContent = twoDigits(visibleVideos.length);
    setCurrent(0);
}
// Marks one video as selected and updates the info texts
function setCurrent(index) {
    currentIndex = index;
    const video = visibleVideos[index];
    Array.from(track.children).forEach(function (item, itemIndex) {
        const button = item.querySelector('button');
        const active = itemIndex === index;
        item.classList.toggle('is-active', active);
        if (active) {
            button.setAttribute('aria-current', 'true');
        } else {
            button.removeAttribute('aria-current');
        }
    });
    counterCurrent.textContent = twoDigits(index + 1);
    infoBrand.textContent = video.brand;
    infoProduct.textContent = video.product;
    infoCategory.textContent = CATEGORIES[video.category];
    progress.style.width = ((index + 1) / visibleVideos.length) * 100 + '%';
}
// Moves to a video; after the last one it starts again from the first
function goTo(index) {
    const total = visibleVideos.length;
    const target = (index + total) % total;
    const item = track.children[target];
    track.scrollTo({
        left: item.offsetLeft,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
    setCurrent(target);
}
// One filter button, e.g. "Kaikki 13"
function buildFilterButton(key, label, count, pressed) {
    const button = createElement('button', 'filter-button', label);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(pressed));
    button.append(' ', createElement('span', 'filter-count', String(count)));
    button.addEventListener('click', function () {
        filters.querySelectorAll('.filter-button').forEach(function (other) {
            other.setAttribute('aria-pressed', String(other === button));
        });
        if (key === 'all') {
            visibleVideos = VIDEOS;
        } else {
            visibleVideos = VIDEOS.filter(function (video) {
                return video.category === key;
            });
        }
        renderCards();
    });
    return button;
}
// "Kaikki" plus one button for each group that has videos
function renderFilters() {
    const buttons = [buildFilterButton('all', 'Kaikki', VIDEOS.length, true)];
    Object.keys(CATEGORIES).forEach(function (key) {
        const count = VIDEOS.filter(function (video) {
            return video.category === key;
        }).length;
        if (count > 0) {
            buttons.push(buildFilterButton(key, CATEGORIES[key], count, false));
        }
    });
    filters.replaceChildren(...buttons);
}
// Opens the selected video in the player window
function openPlayer() {
    const video = visibleVideos[currentIndex];
    // The browser's own controls; without a file only an empty dark box
    const media = createElement('video');
    if (video.video) {
        media.controls = true;
        media.playsInline = true;
        media.preload = 'metadata';
        media.src = video.video;
        media.setAttribute('aria-label', video.brand + ': ' + video.product);
    } else {
        media.setAttribute('aria-hidden', 'true');
    }
    playerMedia.replaceChildren(media);
    playerNumber.textContent = (VIDEOS.indexOf(video) + 1) + ' / ' + VIDEOS.length;
    playerTitle.textContent = video.brand;
    playerProduct.textContent = video.product;
    document.body.classList.add('no-scroll');
    player.showModal();
    updateAutoplay();
    // Start playing right away, the visitor opened the video themselves
    const playPromise = media.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // Autoplay was blocked, the visitor can press play instead
        });
    }
}
/* ----------------------------------------------------------
   Automatic browsing (WCAG 2.2.2: can be paused)
   ---------------------------------------------------------- */
const AUTOPLAY_DELAY = 5000;
// Stopped by the user (button, arrows, cards, filters or touch)
let autoplayStopped = prefersReducedMotion();
// Paused for a moment: pointer or focus on the carousel, or section off screen
let pointerInside = false;
let focusInside = false;
let worksVisible = false;
let autoplayTimer = null;
// Starts or stops the timer to match the current state
function updateAutoplay() {
    const shouldRun =
        !autoplayStopped &&
        !pointerInside &&
        !focusInside &&
        !player.open &&
        worksVisible;
    if (shouldRun && autoplayTimer === null) {
        autoplayTimer = window.setInterval(function () {
            goTo(currentIndex + 1);
        }, AUTOPLAY_DELAY);
    } else if (!shouldRun && autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
    }
}
// Updates the button and the screen reader counter, then the timer
function setAutoplayStopped(stopped) {
    autoplayStopped = stopped;
    autoplayButton.setAttribute('aria-pressed', String(stopped));
    autoplayButton.setAttribute(
        'aria-label',
        stopped ? 'Jatka automaattista selausta' : 'Pysäytä automaattinen selaus'
    );
    // \uFE0E shows the symbol as text, not as a coloured emoji
    autoplayButton.textContent = stopped ? '▶\uFE0E' : '⏸\uFE0E';
    // A counter changing every 5 seconds would be read out all the time
    counter.setAttribute('aria-live', stopped ? 'polite' : 'off');
    updateAutoplay();
}
function stopAutoplay() {
    if (!autoplayStopped) {
        setAutoplayStopped(true);
    }
}
autoplayButton.addEventListener('click', function () {
    setAutoplayStopped(!autoplayStopped);
});
// Pause while the pointer or keyboard focus is on the carousel or its info
[worksInfo, carousel].forEach(function (area) {
    area.addEventListener('mouseenter', function () {
        pointerInside = true;
        updateAutoplay();
    });
    area.addEventListener('mouseleave', function () {
        pointerInside = false;
        updateAutoplay();
    });
    area.addEventListener('focusin', function () {
        focusInside = true;
        updateAutoplay();
    });
    area.addEventListener('focusout', function (event) {
        const next = event.relatedTarget;
        focusInside = Boolean(next) && (worksInfo.contains(next) || carousel.contains(next));
        updateAutoplay();
    });
});
// Touching the carousel or choosing a filter stops browsing for good
carousel.addEventListener('pointerdown', stopAutoplay);
filters.addEventListener('click', stopAutoplay);
// Run only while the works section is on screen
const worksObserver = new IntersectionObserver(function (entries) {
    worksVisible = entries[0].isIntersecting;
    updateAutoplay();
});
worksObserver.observe(worksSection);
prevButton.addEventListener('click', function () {
    stopAutoplay();
    goTo(currentIndex - 1);
});
nextButton.addEventListener('click', function () {
    stopAutoplay();
    goTo(currentIndex + 1);
});
watchButton.addEventListener('click', openPlayer);
playerClose.addEventListener('click', function () {
    player.close();
});
closeOnBackdropClick(player);
// When the player closes (button, Esc or backdrop): stop the video
player.addEventListener('close', function () {
    playerMedia.replaceChildren();
    document.body.classList.remove('no-scroll');
    updateAutoplay();
});
// Start
videoCount.textContent = String(VIDEOS.length);
renderFilters();
renderCards();
setAutoplayStopped(autoplayStopped);
/* ==========================================================
   Privacy notice
   ========================================================== */
const privacy = document.getElementById('privacy');
const privacyOpen = document.getElementById('privacy-open');
const privacyClose = document.getElementById('privacy-close');
privacyOpen.addEventListener('click', function () {
    document.body.classList.add('no-scroll');
    privacy.showModal();
});
privacyClose.addEventListener('click', function () {
    privacy.close();
});
closeOnBackdropClick(privacy);
privacy.addEventListener('close', function () {
    document.body.classList.remove('no-scroll');
});