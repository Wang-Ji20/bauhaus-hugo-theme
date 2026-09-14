// Lightweight Bauhaus Site Interactions (< 2KB)
document.addEventListener("DOMContentLoaded", () => {
    // 1. Accessible Image ALT Button Toggle
    const altButtons = document.querySelectorAll(".alt-toggle-btn");
    altButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const figure = btn.closest(".bauhaus-figure");
            if (!figure) return;
            const panel = figure.querySelector(".alt-panel");
            if (!panel) return;
            const isExpanded = btn.getAttribute("aria-expanded") === "true";
            btn.setAttribute("aria-expanded", !isExpanded);
            panel.classList.toggle("is-open", !isExpanded);
            if (!isExpanded) {
                panel.focus();
            }
        });
    });

    // 2. Active TOC Highlighting (Distill Layout)
    const tocLinks = document.querySelectorAll(
        ".distill-toc nav a, .mobile-toc-details nav a",
    );
    const headings = Array.from(
        document.querySelectorAll(".distill-middle h2, .distill-middle h3"),
    );

    if (headings.length > 0 && tocLinks.length > 0) {
        let isClickScrolling = false;
        let clickTimeout = null;

        const setActiveLink = (targetHref) => {
            if (!targetHref) return;
            tocLinks.forEach((link) => {
                if (link.getAttribute("href") === targetHref) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        };

        // Instant click highlighting (fixes near-sections and no-scroll cases)
        tocLinks.forEach((link) => {
            link.addEventListener("click", () => {
                const href = link.getAttribute("href");
                setActiveLink(href);
                isClickScrolling = true;
                clearTimeout(clickTimeout);
                clickTimeout = setTimeout(() => {
                    isClickScrolling = false;
                }, 800);
            });
        });

        // Accurate reading-position scroll spy
        let ticking = false;
        const updateOnScroll = () => {
            if (isClickScrolling) return;

            // If scrolled to bottom of document, activate the last heading
            const isBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 60;
            if (isBottom) {
                const last = headings[headings.length - 1];
                if (last && last.id) {
                    setActiveLink("#" + last.id);
                    return;
                }
            }

            // Otherwise find the heading that has passed the reading threshold (top 130px)
            const readingThreshold = 130;
            let activeId = null;

            for (let i = 0; i < headings.length; i++) {
                const rect = headings[i].getBoundingClientRect();
                if (rect.top <= readingThreshold) {
                    activeId = "#" + headings[i].id;
                } else {
                    break;
                }
            }

            if (!activeId && headings.length > 0) {
                activeId = "#" + headings[0].id;
            }

            if (activeId) {
                setActiveLink(activeId);
            }
        };

        window.addEventListener(
            "scroll",
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        updateOnScroll();
                        ticking = false;
                    });
                    ticking = true;
                }
            },
            { passive: true },
        );

        // Initial check on load (handle hash if present)
        if (window.location.hash) {
            try {
                setActiveLink(decodeURIComponent(window.location.hash));
            } catch (err) {
                setActiveLink(window.location.hash);
            }
        } else {
            updateOnScroll();
        }
    }

    // 3. Sync Distill Right Margin with Footnotes
    const footnotes = document.querySelector(".footnotes");
    const distillRight = document.querySelector(".distill-right");
    const distillGrid = document.querySelector(".distill-grid");
    if (footnotes && distillRight) {
        const fnItems = footnotes.querySelectorAll("ol > li");
        if (fnItems.length > 0) {
            distillRight.classList.add("has-content");
            if (distillGrid) {
                distillGrid.classList.add("has-sidenotes");
            }
            const container = document.createElement("div");
            container.className = "sidenotes-list";
            fnItems.forEach((li, idx) => {
                const item = document.createElement("div");
                item.className = "sidenote-item";
                const num = idx + 1;
                // Clean text excluding backref
                const clone = li.cloneNode(true);
                const backref = clone.querySelector(".footnote-backref");
                if (backref) backref.remove();
                item.innerHTML = `<span class="sidenote-num">[${num}]</span> ${clone.innerHTML}`;
                container.appendChild(item);
            });
            distillRight.appendChild(container);
        }
    }
});
