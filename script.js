
/* =========================================================
   VOID 3.0 — OPTIMIZED INTERACTIVE ENGINE
   Blood Red / Deep Black
   HTML + CSS + Vanilla JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. CONFIGURATION & UTILITIES
    ===================================================== */

    const CONFIG = {
        red: "#ff263c",
        secret: "NULLSTAR",

        desktopParticles: 42,
        mobileParticles: 18,

        desktopCellWidth: 38,
        mobileCellWidth: 48,

        desktopCellHeight: 28,
        mobileCellHeight: 34,

        desktopLightRadius: 180,
        mobileLightRadius: 125,

        desktopFPS: 40,
        mobileFPS: 30,

        connectionDistance: 125,
        mobileConnectionDistance: 85
    };

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const $$ = (selector, root = document) =>
        [...root.querySelectorAll(selector)];

    const pad = (value) =>
        String(value).padStart(2, "0");

    const randomHex = () =>
        Math.floor(Math.random() * 256)
            .toString(16)
            .padStart(2, "0")
            .toUpperCase();

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const mobileQuery = window.matchMedia(
        "(max-width: 720px)"
    );

    const finePointer = window.matchMedia(
        "(pointer: fine)"
    ).matches;

    const bootTime = Date.now();

    const GLYPHS = "01#$%&*<>/\\=+?[]{}";

    let isMobile = mobileQuery.matches;
    let pageVisible = !document.hidden;

    /* =====================================================
       02. CINEMATIC LOADER
    ===================================================== */

    const loader = $("#void-loader");
    const loaderStatus = $("#loader-status");

    const loaderMessages = [
        "INITIALIZING UNKNOWN NETWORK...",
        "DECODING MEMORY...",
        "ESTABLISHING SECURE CONNECTION...",
        "ACCESS GRANTED."
    ];

    let loaderIndex = 0;
    let loaderDismissed = false;

    let loaderTimer = null;
    let loaderMessageTimer = null;

    function hideLoader() {

        if (!loader || loaderDismissed) return;

        loaderDismissed = true;

        clearTimeout(loaderTimer);
        clearInterval(loaderMessageTimer);

        const elapsed = Date.now() - bootTime;

        const minimumTime = reducedMotion ? 0 : 1800;

        const remaining = Math.max(
            0,
            minimumTime - elapsed
        );

        setTimeout(() => {

            loader.classList.add("loader-hidden");

            setTimeout(() => {
                loader.remove();
            }, 1000);

        }, remaining);

    }

    if (loader) {

        if (loaderStatus && !reducedMotion) {

            loaderMessageTimer = setInterval(() => {

                loaderIndex++;

                if (loaderIndex < loaderMessages.length) {

                    loaderStatus.textContent =
                        loaderMessages[loaderIndex];

                } else {

                    clearInterval(loaderMessageTimer);

                }

            }, 600);

        }

        if (document.readyState === "complete") {

            hideLoader();

        } else {

            window.addEventListener("load", hideLoader, {
                once: true
            });

        }

        loaderTimer = setTimeout(hideLoader, 6500);

    }


    /* =====================================================
       03. HEADLINE DECRYPT EFFECT
    ===================================================== */

    function decodeText(element, delay = 0) {

        if (!element || reducedMotion) return;

        const original = element.textContent;

        if (!original.trim()) return;

        let frame = 0;

        const totalFrames = original.length * 3 + 5;

        setTimeout(() => {

            const timer = setInterval(() => {

                element.textContent = [...original]
                    .map((character, index) => {

                        if (character === " ") return " ";

                        if (index < frame / 3) {
                            return character;
                        }

                        return GLYPHS[
                            Math.floor(
                                Math.random() * GLYPHS.length
                            )
                        ];

                    })
                    .join("");

                frame++;

                if (frame >= totalFrames) {

                    element.textContent = original;

                    clearInterval(timer);

                }

            }, 35);

        }, delay);

    }

    $$("[data-decode]").forEach((element, index) => {

        decodeText(element, 400 + index * 350);

    });


    /* =====================================================
       04. HERO BOOT TEXT
    ===================================================== */

    const bootText = $("#boot-text");

    const bootMessage =
        "INITIALIZING SECURE CHANNEL... ACCESS GRANTED";

    if (bootText) {

        if (reducedMotion) {

            bootText.textContent = bootMessage;

        } else {

            let index = 0;

            function typeBoot() {

                bootText.textContent =
                    bootMessage.slice(0, index);

                index++;

                if (index <= bootMessage.length) {

                    setTimeout(typeBoot, 38);

                }

            }

            setTimeout(typeBoot, 500);

        }

    }


    /* =====================================================
       05. OPTIMIZED CANVAS ENGINE
    ===================================================== */

    const hero = $(".hero");
    const canvas = $("#dump");

    const ctx = canvas
        ? canvas.getContext("2d", {
            alpha: true,
            desynchronized: true
        })
        : null;

    let canvasWidth = 0;
    let canvasHeight = 0;

    let memoryCells = [];
    let particles = [];

    let canvasFrame = null;

    let lastFrameTime = 0;
    let lastMutationTime = 0;
    let lastPointerMove = performance.now();

    let fpsFrames = 0;
    let fpsStart = performance.now();

    let light = {
        x: 0,
        y: 0
    };

    const fpsElement = $("#hud-fps");

    function getCanvasSettings() {

        return {

            cellWidth: isMobile
                ? CONFIG.mobileCellWidth
                : CONFIG.desktopCellWidth,

            cellHeight: isMobile
                ? CONFIG.mobileCellHeight
                : CONFIG.desktopCellHeight,

            particleCount: isMobile
                ? CONFIG.mobileParticles
                : CONFIG.desktopParticles,

            lightRadius: isMobile
                ? CONFIG.mobileLightRadius
                : CONFIG.desktopLightRadius,

            connectionDistance: isMobile
                ? CONFIG.mobileConnectionDistance
                : CONFIG.connectionDistance,

            frameInterval: 1000 / (
                isMobile
                    ? CONFIG.mobileFPS
                    : CONFIG.desktopFPS
            )

        };

    }


    // Create memory grid and particles

    function buildCanvas() {

        if (!hero || !canvas || !ctx) return;

        const settings = getCanvasSettings();

        // Lower pixel density saves GPU memory

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            isMobile ? 1.25 : 1.5
        );

        canvasWidth = hero.clientWidth;
        canvasHeight = hero.clientHeight;

        canvas.width = Math.round(canvasWidth * dpr);
        canvas.height = Math.round(canvasHeight * dpr);

        canvas.style.width = canvasWidth + "px";
        canvas.style.height = canvasHeight + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        memoryCells = [];

        const columns = Math.ceil(
            canvasWidth / settings.cellWidth
        );

        const rows = Math.ceil(
            canvasHeight / settings.cellHeight
        );

        for (let row = 0; row < rows; row++) {

            for (let column = 0; column < columns; column++) {

                memoryCells.push({

                    x: column * settings.cellWidth + 5,

                    y: row * settings.cellHeight + 15,

                    value: randomHex(),

                    secret: false

                });

            }

        }


        // Hide secret word in memory grid

        const keyLength = CONFIG.secret.length;

        if (columns >= keyLength) {

            const startColumn = Math.max(
                0,
                Math.min(
                    columns - keyLength,
                    Math.floor(columns * 0.82) - keyLength
                )
            );

            const secretRow = Math.min(3, rows - 1);

            [...CONFIG.secret].forEach((letter, index) => {

                const cell = memoryCells[
                    secretRow * columns + startColumn + index
                ];

                if (cell) {

                    cell.value = letter;
                    cell.secret = true;

                }

            });

        }


        // Create particles

        particles = [];

        for (
            let i = 0;
            i < settings.particleCount;
            i++
        ) {

            particles.push({

                x: Math.random() * canvasWidth,
                y: Math.random() * canvasHeight,

                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,

                radius: Math.random() * 1.4 + 0.5

            });

        }

        light = {
            x: canvasWidth * 0.68,
            y: canvasHeight * 0.45
        };

        lastPointerMove = performance.now() - 4000;

        drawMemory();

    }


    // Draw hidden memory characters

    function drawMemory() {

        if (!ctx) return;

        const settings = getCanvasSettings();

        ctx.font = "11px 'IBM Plex Mono', monospace";

        for (const cell of memoryCells) {

            const distance = Math.hypot(
                cell.x - light.x,
                cell.y - light.y
            );

            const intensity = Math.max(
                0,
                1 - distance / settings.lightRadius
            );

            if (cell.secret && intensity > 0.32) {

                ctx.fillStyle =
                    `rgba(255,255,255,${Math.min(1, intensity * 1.5)})`;

                ctx.shadowBlur = isMobile ? 0 : 8;
                ctx.shadowColor = CONFIG.red;

            } else {

                ctx.fillStyle = cell.secret
                    ? "rgba(255,38,60,0.025)"
                    : `rgba(255,38,60,${0.04 + intensity * 0.48})`;

                ctx.shadowBlur = 0;

            }

            ctx.fillText(
                cell.value,
                cell.x,
                cell.y
            );

        }

        ctx.shadowBlur = 0;

    }


    // Move particles

    function updateParticles(delta) {

        const movement = Math.min(delta / 16.67, 2);

        for (const particle of particles) {

            particle.x += particle.vx * movement;
            particle.y += particle.vy * movement;

            if (
                particle.x < 0 ||
                particle.x > canvasWidth
            ) {

                particle.vx *= -1;

                particle.x = Math.max(
                    0,
                    Math.min(canvasWidth, particle.x)
                );

            }

            if (
                particle.y < 0 ||
                particle.y > canvasHeight
            ) {

                particle.vy *= -1;

                particle.y = Math.max(
                    0,
                    Math.min(canvasHeight, particle.y)
                );

            }

        }

    }


    // Draw connected particle network

    function drawParticles() {

        const settings = getCanvasSettings();

        const maxDistanceSquared =
            settings.connectionDistance ** 2;

        for (let i = 0; i < particles.length; i++) {

            const a = particles[i];

            for (let j = i + 1; j < particles.length; j++) {

                const b = particles[j];

                const dx = a.x - b.x;
                const dy = a.y - b.y;

                const distanceSquared =
                    dx * dx + dy * dy;

                if (distanceSquared < maxDistanceSquared) {

                    const distance = Math.sqrt(distanceSquared);

                    const opacity =
                        0.18 * (
                            1 - distance / settings.connectionDistance
                        );

                    ctx.beginPath();

                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);

                    ctx.strokeStyle =
                        `rgba(255,38,60,${opacity})`;

                    ctx.lineWidth = 0.65;

                    ctx.stroke();

                }

            }

        }


        // Draw particle dots

        ctx.fillStyle = CONFIG.red;

        for (const particle of particles) {

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }

    }


    // Mouse flashlight

    function updateLight(event) {

        if (!hero) return;

        const rect = hero.getBoundingClientRect();

        light.x = event.clientX - rect.left;
        light.y = event.clientY - rect.top;

        lastPointerMove = performance.now();

        if (reducedMotion) {
            drawMemory();
        }

    }


    // Main animation loop

    function animateCanvas(timestamp) {

        canvasFrame = null;

        if (
            !pageVisible ||
            reducedMotion ||
            !ctx
        ) return;

        const settings = getCanvasSettings();

        if (
            timestamp - lastFrameTime >= settings.frameInterval
        ) {

            const delta = lastFrameTime
                ? timestamp - lastFrameTime
                : settings.frameInterval;

            lastFrameTime = timestamp;


            // Slowly move flashlight when idle

            if (timestamp - lastPointerMove > 3000) {

                const targetX =
                    canvasWidth * (
                        0.55 + 0.32 * Math.sin(timestamp / 3100)
                    );

                const targetY =
                    canvasHeight * (
                        0.45 + 0.30 * Math.sin(timestamp / 2300)
                    );

                light.x += (targetX - light.x) * 0.045;
                light.y += (targetY - light.y) * 0.045;

            }


            // Update a few memory characters

            if (
                timestamp - lastMutationTime > 180 &&
                memoryCells.length
            ) {

                lastMutationTime = timestamp;

                for (let i = 0; i < 2; i++) {

                    const index = Math.floor(
                        Math.random() * memoryCells.length
                    );

                    if (!memoryCells[index].secret) {

                        memoryCells[index].value = randomHex();

                    }

                }

            }


            ctx.clearRect(
                0,
                0,
                canvasWidth,
                canvasHeight
            );

            updateParticles(delta);
            drawParticles();
            drawMemory();


            // FPS display

            fpsFrames++;

            if (timestamp - fpsStart >= 1000) {

                if (fpsElement) {

                    fpsElement.textContent =
                        Math.round(
                            fpsFrames * 1000 /
                            (timestamp - fpsStart)
                        ) + " FPS";

                }

                fpsFrames = 0;
                fpsStart = timestamp;

            }

        }

        canvasFrame = requestAnimationFrame(animateCanvas);

    }


    function startCanvas() {

        if (
            !ctx ||
            !pageVisible ||
            reducedMotion ||
            canvasFrame !== null
        ) return;

        lastFrameTime = 0;

        canvasFrame = requestAnimationFrame(animateCanvas);

    }


    function stopCanvas() {

        if (canvasFrame !== null) {

            cancelAnimationFrame(canvasFrame);

            canvasFrame = null;

        }

    }


    // Canvas initialization

    if (hero && canvas && ctx) {

        buildCanvas();

        hero.addEventListener(
            "pointermove",
            updateLight,
            { passive: true }
        );

        hero.addEventListener(
            "pointerdown",
            updateLight,
            { passive: true }
        );

        hero.addEventListener("pointerleave", () => {

            lastPointerMove = performance.now() - 4000;

        });


        if (reducedMotion) {

            if (fpsElement) {
                fpsElement.textContent = "STATIC";
            }

        } else {

            startCanvas();

        }


        // Responsive resizing

        if ("ResizeObserver" in window) {

            let resizeTimer;

            const observer = new ResizeObserver(() => {

                clearTimeout(resizeTimer);

                resizeTimer = setTimeout(() => {

                    if (hero.isConnected) {
                        buildCanvas();
                    }

                }, 150);

            });

            observer.observe(hero);

        } else {

            window.addEventListener("resize", buildCanvas, {
                passive: true
            });

        }


        // Update settings when switching device orientation

        function handleDeviceChange() {

            const nextMobile = mobileQuery.matches;

            if (nextMobile !== isMobile) {

                isMobile = nextMobile;

                buildCanvas();

            }

        }

        if (mobileQuery.addEventListener) {

            mobileQuery.addEventListener(
                "change",
                handleDeviceChange
            );

        } else {

            mobileQuery.addListener(handleDeviceChange);

        }


        if (document.fonts?.ready) {

            document.fonts.ready.then(() => {
                drawMemory();
            });

        }

    } else if (fpsElement) {

        fpsElement.textContent = "N/A";

    }


    /* =====================================================
       06. RED CURSOR GLOW
    ===================================================== */

    const cursorGlow = $(".cursor-glow");

    if (
        cursorGlow &&
        finePointer &&
        !reducedMotion
    ) {

        let glowScheduled = false;
        let pointerX = 0;
        let pointerY = 0;

        window.addEventListener("pointermove", (event) => {

            pointerX = event.clientX;
            pointerY = event.clientY;

            if (glowScheduled) return;

            glowScheduled = true;

            requestAnimationFrame(() => {

                cursorGlow.style.left = pointerX + "px";
                cursorGlow.style.top = pointerY + "px";

                glowScheduled = false;

            });

        }, { passive: true });

    }


    /* =====================================================
       07. ADVANCED TERMINAL ENGINE
    ===================================================== */

    const terminalInput = $("#command-input");
    const terminalOutput = $("#terminal-output");
    const terminalBody = $("#terminal-body");

    const commandHistory = [];

    let historyIndex = 0;
    let commandQueue = Promise.resolve();

    let operatorUnlocked = false;


    // Print terminal text safely

    function printLine(text, className = "") {

        if (!terminalOutput) return null;

        const line = document.createElement("span");

        if (className) {
            line.className = className;
        }

        line.textContent = text + "\n";

        terminalOutput.appendChild(line);

        while (terminalOutput.children.length > 120) {

            terminalOutput.removeChild(
                terminalOutput.firstElementChild
            );

        }

        if (terminalBody) {

            terminalBody.scrollTop =
                terminalBody.scrollHeight;

        }

        return line;

    }


    // Terminal typing effect

    function typeTerminal(text, className = "ok") {

        return new Promise((resolve) => {

            if (!terminalOutput) {
                resolve();
                return;
            }

            if (reducedMotion) {

                printLine(text, className);

                resolve();

                return;

            }

            const line = document.createElement("span");

            line.className = className;

            terminalOutput.appendChild(line);

            let index = 0;

            const speed = text.length > 200 ? 8 : 15;

            const timer = setInterval(() => {

                index = Math.min(
                    index + 2,
                    text.length
                );

                line.textContent =
                    text.slice(0, index) +
                    (index < text.length ? "▋" : "\n");

                if (terminalBody) {

                    terminalBody.scrollTop =
                        terminalBody.scrollHeight;

                }

                if (index >= text.length) {

                    line.textContent = text + "\n";

                    clearInterval(timer);

                    resolve();

                }

            }, speed);

        });

    }


    // Available terminal commands

    const commands = {

        help: () => `
AVAILABLE COMMANDS
--------------------------------
help       Show all commands
about      About VOID
status     System status
time       Current time
whoami     Identify visitor
secret     Discover hidden clue
matrix     Enter the matrix
scan       Simulated network scan
history    Command history
vault      Open secret archive
unlock     unlock <key>
version    System version
clear      Clear terminal
`,

        about: () => `
WELCOME TO VOID.

A mysterious digital experience.
Reality is just a layer.
Welcome to the unknown.

You are exploring the VOID archive.
`,

        status: () => `
SYSTEM STATUS       ONLINE
SECURITY            ACTIVE
NETWORK             ENCRYPTED
ACCESS              ${operatorUnlocked ? "OPERATOR" : "GUEST"}
THREAT LEVEL        UNKNOWN
ARCHIVE             ${operatorUnlocked ? "UNLOCKED" : "LOCKED"}
`,

        time: () =>
            "CURRENT TIME: " + new Date().toLocaleTimeString(),

        whoami: () => `
IDENTITY       UNKNOWN VISITOR
ACCESS LEVEL   ${operatorUnlocked ? "OPERATOR" : "GUEST"}
SCREEN         ${screen.width} x ${screen.height}
LANGUAGE       ${navigator.language}
TIMEZONE       ${Intl.DateTimeFormat().resolvedOptions().timeZone}
STATUS         OBSERVING...
`,

        secret: () => `
ACCESSING SECRET FILE...

You found something hidden.

Not everything you see is real.

A word is buried inside the memory dump.

Move your light over the hidden characters.

Then type:
unlock <key>
`,

        matrix: () => `
WAKE UP, VISITOR.

The system is watching.
Reality is not what it seems.

You have crossed the visible layer.

WELCOME TO THE VOID.
`,

        scan: () => `
INITIALIZING SIMULATED SCAN...

10.0.0.1      GATEWAY       OPEN
10.0.0.7      ARCHIVE       SEALED
10.0.0.13     UNKNOWN       LISTENING
10.0.0.21     VOID NODE     UNKNOWN

SCAN COMPLETE.

THIS IS A FICTIONAL SYSTEM SIMULATION.
`,

        history: () => {

            return commandHistory.length
                ? commandHistory.map(
                    (item, index) => `${index + 1}. ${item}`
                ).join("\n")
                : "NO COMMAND HISTORY FOUND.";

        },

        version: () => `
VOID SYSTEM
VERSION: 3.0.0
BUILD: 2026
INTERFACE: WEB
STATUS: STABLE
`,

        unlock: (argument) => {

            if (
                argument.trim().toUpperCase() === CONFIG.secret
            ) {

                operatorUnlocked = true;

                return `
ACCESS GRANTED.

OPERATOR LEVEL ACTIVATED.

YOU LOOKED WHERE NOBODY LOOKS.

WELCOME TO THE OTHER SIDE OF THE LAYER.
`;

            }

            return `
ACCESS DENIED.

Incorrect access key.

HINT: SEARCH THE MEMORY DUMP.
`;

        },

        vault: () => {

            if (!operatorUnlocked) {

                return `
ACCESS DENIED.

THIS ARCHIVE REQUIRES OPERATOR ACCESS.

Discover the hidden key and use:
unlock <key>
`;

            }

            return `
╔══════════════════════════════╗
         SECRET ARCHIVE
╚══════════════════════════════╝

SUBJECT: THE UNKNOWN

The greatest mystery is not what
you see in the darkness.

It is what you fail to notice
while looking at it.

END OF FILE.
`;

        }

    };


    // Execute command

    async function executeCommand(raw) {

        const trimmed = raw.trim();

        if (!trimmed) return;

        const [name, ...argumentParts] =
            trimmed.split(/\s+/);

        const commandName = name.toLowerCase();

        const argument = argumentParts.join(" ");


        if (commandName === "clear") {

            terminalOutput?.replaceChildren();

            return;

        }


        printLine(
            "visitor@void:~$ " + trimmed,
            "cmd"
        );

        let response;

        if (
            Object.prototype.hasOwnProperty.call(
                commands,
                commandName
            )
        ) {

            try {

                response = commands[commandName](argument);

            } catch (error) {

                console.error("VOID command error:", error);

                response = "SYSTEM ERROR: COMMAND FAILED.";

            }

        } else {

            response =
                `COMMAND NOT FOUND: ${commandName}\n` +
                "Type 'help' to see available commands.";

        }

        await typeTerminal(response, "ok");

    }


    // Queue commands to prevent overlapping animations

    function submitCommand(raw) {

        const command = raw.trim();

        if (!command) return;

        if (terminalInput) {
            terminalInput.value = "";
        }

        if (
            commandHistory[commandHistory.length - 1] !== command
        ) {

            commandHistory.push(command);

        }

        historyIndex = commandHistory.length;

        commandQueue = commandQueue
            .then(() => executeCommand(command))
            .catch((error) => {

                console.error(error);

                printLine(
                    "SYSTEM ERROR: PLEASE TRY AGAIN.",
                    "err"
                );

            });

    }


    // Keyboard commands, history and autocomplete

    if (terminalInput) {

        terminalInput.addEventListener("keydown", (event) => {

            if (event.isComposing) return;


            if (event.key === "Enter") {

                event.preventDefault();

                submitCommand(terminalInput.value);

                return;

            }


            if (event.key === "ArrowUp") {

                event.preventDefault();

                historyIndex = Math.max(
                    0,
                    historyIndex - 1
                );

                terminalInput.value =
                    commandHistory[historyIndex] || "";

                return;

            }


            if (event.key === "ArrowDown") {

                event.preventDefault();

                historyIndex = Math.min(
                    commandHistory.length,
                    historyIndex + 1
                );

                terminalInput.value =
                    commandHistory[historyIndex] || "";

                return;

            }


            if (
                event.key === "Tab" &&
                !event.shiftKey &&
                !terminalInput.value.includes(" ")
            ) {

                const current =
                    terminalInput.value.toLowerCase();

                const available = [
                    ...Object.keys(commands),
                    "clear"
                ];

                const match = available.find(
                    (command) => command.startsWith(current)
                );

                if (match) {

                    event.preventDefault();

                    terminalInput.value = match;

                }

            }

        });

    }


    // Click terminal area to focus input

    if (terminalBody && terminalInput) {

        terminalBody.addEventListener("click", () => {

            const selection = window.getSelection();

            if (!selection || selection.isCollapsed) {

                terminalInput.focus({
                    preventScroll: true
                });

            }

        });

    }


    /* =====================================================
       08. QUICK COMMAND BUTTONS
    ===================================================== */

    $$("[data-terminal-command]").forEach((button) => {

        button.addEventListener("click", () => {

            const command =
                button.dataset.terminalCommand;

            if (!command) return;

            submitCommand(command);

            $("#terminal")?.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth"
            });

            terminalInput?.focus({
                preventScroll: true
            });

        });

    });


    /* =====================================================
       09. CLASSIFIED FILE CARDS
    ===================================================== */

    $$(".file-card[data-command]").forEach((card) => {

        card.addEventListener("click", (event) => {

            if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) return;

            const command = card.dataset.command;

            if (!command) return;

            setTimeout(() => {

                submitCommand(command);

                terminalInput?.focus({
                    preventScroll: true
                });

            }, 450);

        });

    });


    /* =====================================================
       10. LIVE CLOCK & UPTIME
    ===================================================== */

    const uptimeElement = $("#uptime");
    const clockElement = $("#hud-clock");

    function updateClock() {

        const now = new Date();

        const uptime = Math.floor(
            (Date.now() - bootTime) / 1000
        );

        const hours = Math.floor(uptime / 3600);

        const minutes = Math.floor(
            (uptime % 3600) / 60
        );

        const seconds = uptime % 60;

        if (uptimeElement) {

            uptimeElement.textContent =
                "ONLINE " +
                pad(hours) + ":" +
                pad(minutes) + ":" +
                pad(seconds);

        }

        if (clockElement) {

            clockElement.textContent =
                pad(now.getHours()) + ":" +
                pad(now.getMinutes()) + ":" +
                pad(now.getSeconds());

        }

    }

    updateClock();

    setInterval(updateClock, 1000);


    /* =====================================================
       11. HUD COORDINATES
    ===================================================== */

    const coordinates = $("#hud-coords");

    if (coordinates) {

        window.addEventListener("pointermove", (event) => {

            coordinates.textContent =
                "X:" + String(event.clientX).padStart(4, "0") +
                " Y:" + String(event.clientY).padStart(4, "0");

        }, { passive: true });

    }


    /* =====================================================
       12. MOBILE NAVIGATION
    ===================================================== */

    const navToggle = $(".nav-toggle");
    const navLinks = $("#nav-links");

    function closeMobileMenu() {

        if (!navToggle || !navLinks) return;

        navLinks.classList.remove("open");

        navToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        navToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }

    if (navToggle && navLinks) {

        navToggle.addEventListener("click", () => {

            const open =
                navLinks.classList.toggle("open");

            navToggle.setAttribute(
                "aria-expanded",
                String(open)
            );

            navToggle.setAttribute(
                "aria-label",
                open ? "Close navigation" : "Open navigation"
            );

        });


        $$("a", navLinks).forEach((link) => {

            link.addEventListener("click", closeMobileMenu);

        });


        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });


        document.addEventListener("click", (event) => {

            if (
                navLinks.classList.contains("open") &&
                !navLinks.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {

                closeMobileMenu();

            }

        });

    }


    /* =====================================================
       13. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const revealElements = $$(
        "[data-reveal], .file-card"
    );

    revealElements.forEach((element) => {

        element.setAttribute("data-reveal", "");

    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        entry.target.classList.remove(
                            "reveal-pending"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );


        revealElements.forEach((element) => {

            if (reducedMotion) {

                element.classList.add("visible");

            } else {

                element.classList.add("reveal-pending");

                revealObserver.observe(element);

            }

        });

    } else {

        revealElements.forEach((element) => {

            element.classList.add("visible");

            element.classList.remove("reveal-pending");

        });

    }


    /* =====================================================
       14. SCROLL PROGRESS & ACTIVE NAVIGATION
    ===================================================== */

    const progressBar = $("#scroll-progress");

    const navigationLinks = $$(".nav-links a");

    const sectionIds = [
        "home",
        "about",
        "archives",
        "terminal",
        "contact"
    ];

    let scrollScheduled = false;

    function updateScrollUI() {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollableHeight > 0
            ? window.scrollY / scrollableHeight * 100
            : 0;

        if (progressBar) {

            progressBar.style.width =
                Math.min(100, Math.max(0, progress)) + "%";

        }


        let currentSection = "home";

        const threshold = window.innerHeight * 0.42;

        for (const id of sectionIds) {

            const section = document.getElementById(id);

            if (!section) continue;

            if (
                section.getBoundingClientRect().top <= threshold
            ) {

                currentSection = id;

            }

        }


        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 3;

        if (atBottom) {
            currentSection = "contact";
        }


        navigationLinks.forEach((link) => {

            const active =
                link.getAttribute("href") === "#" + currentSection;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

        scrollScheduled = false;

    }


    function requestScrollUpdate() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        requestAnimationFrame(updateScrollUI);

    }

    window.addEventListener(
        "scroll",
        requestScrollUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestScrollUpdate,
        { passive: true }
    );

    updateScrollUI();


    /* =====================================================
       15. PAGE VISIBILITY & PERFORMANCE
    ===================================================== */

    document.addEventListener("visibilitychange", () => {

        pageVisible = !document.hidden;

        if (!pageVisible) {

            stopCanvas();

        } else {

            startCanvas();

        }

    });


    /* =====================================================
       16. KEYBOARD EASTER EGG
    ===================================================== */

    const secretSequence = [
        "ArrowUp",
        "ArrowUp",
        "ArrowDown",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "ArrowLeft",
        "ArrowRight"
    ];

    let secretPosition = 0;

    document.addEventListener("keydown", (event) => {

        if (
            event.target instanceof HTMLElement &&
            (
                event.target.isContentEditable ||
                ["INPUT", "TEXTAREA", "SELECT"].includes(
                    event.target.tagName
                )
            )
        ) return;

        if (
            event.key === secretSequence[secretPosition]
        ) {

            secretPosition++;

            if (secretPosition === secretSequence.length) {

                secretPosition = 0;

                printLine(
                    "HIDDEN SIGNAL DETECTED. TYPE 'SECRET' IN THE TERMINAL.",
                    "ok"
                );

                $("#terminal")?.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth"
                });

            }

        } else {

            secretPosition =
                event.key === secretSequence[0] ? 1 : 0;

        }

    });


    /* =====================================================
       17. CONSOLE EXPERIENCE
    ===================================================== */

    console.log(
        "%cVOID SYSTEM 3.0",
        "color:#ff263c;font-size:28px;font-weight:bold;letter-spacing:4px;"
    );

    console.log(
        "%cYOU WERE NEVER SUPPOSED TO FIND THIS.",
        "color:#ffffff;font-size:12px;letter-spacing:3px;"
    );

    console.log(
        "%cHINT: SEARCH THE MEMORY DUMP.",
        "color:#ff263c;font-size:12px;"
    );


    /* =====================================================
       18. SYSTEM INITIALIZATION
    ===================================================== */

    console.log(
        "%cALL SYSTEMS INITIALIZED",
        "color:#ff263c;font-size:14px;font-weight:bold;"
    );

/* =========================================
   SECRET HAMSTER INTERACTION 🐹
========================================= */

const hamster = document.getElementById("void-hamster");
const hamsterMessage = document.getElementById("hamster-message");

if (hamster && hamsterMessage) {

    const hamsterMessages = [
        "The void has a visitor...",
        "Don't trust the red pixels.",
        "I saw something behind you.",
        "Have you discovered NULLSTAR?",
        "I am the real system administrator.",
        "Please bring me some sunflower seeds.",
        "SYSTEM ERROR: TOO CUTE.",
        "Why are you still here? Go explore.",
        "The archive is watching you.",
        "I know what you did last session."
    ];

    let hamsterIndex = 0;
    let messageTimer;

    hamster.addEventListener("click", () => {

        hamsterIndex =
            (hamsterIndex + 1) % hamsterMessages.length;

        hamsterMessage.textContent =
            hamsterMessages[hamsterIndex];

        hamster.classList.remove("hamster-clicked");
        hamster.classList.add("show-message");

        void hamster.offsetWidth;

        hamster.classList.add("hamster-clicked");

        clearTimeout(messageTimer);

        messageTimer = setTimeout(() => {

            hamster.classList.remove("show-message");

        }, 3500);

        setTimeout(() => {

            hamster.classList.remove("hamster-clicked");

        }, 550);

    });

}


});
