/* ==========================================================================
   ØUR EXHIBITS // DESIGN STUDIO JS MODULE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. MOBILE MENU NAVIGATION TOGGLE
    // -------------------------------------------------------------
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const sidebar = document.getElementById('terminal-nav');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // -------------------------------------------------------------
    // 2. PROJECT GRID FILTERING
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const exhibitCards = document.querySelectorAll('.exhibit-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const categoryFilter = btn.getAttribute('data-filter');

            // Filter Exhibit Cards
            exhibitCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                if (categoryFilter === 'all') {
                    // Hide the research placeholder in 'all' view
                    if (card.classList.contains('research-placeholder-card')) {
                        card.style.display = 'none';
                    } else {
                        card.style.display = 'flex';
                    }
                } else {
                    if (cardCat === categoryFilter) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 3. PROJECT DIAGNOSTICS LIGHTBOX CONTROLLER
    // -------------------------------------------------------------
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxSpecsContainer = document.getElementById('lightbox-specs');
    
    // Zoom levels configuration
    let zoomLevel = 1;
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    const resetZoomBtn = document.getElementById('reset-zoom-btn');

    function applyZoom() {
        if (lightboxImg) {
            lightboxImg.style.transform = `scale(${zoomLevel})`;
        }
    }

    if (zoomInBtn && zoomOutBtn && resetZoomBtn) {
        zoomInBtn.addEventListener('click', () => {
            zoomLevel = Math.min(zoomLevel + 0.25, 4);
            applyZoom();
        });
        zoomOutBtn.addEventListener('click', () => {
            zoomLevel = Math.max(zoomLevel - 0.25, 0.5);
            applyZoom();
        });
        resetZoomBtn.addEventListener('click', () => {
            zoomLevel = 1;
            applyZoom();
        });
    }

    // Attach click events to card view buttons and images
    const telemetryButtons = document.querySelectorAll('.view-telemetry-btn');
    const cardMediaViews = document.querySelectorAll('.media-container');

    function openExhibitDiagnostics(card) {
        const id = card.getAttribute('data-id');
        const title = card.getAttribute('data-title');
        const mat = card.getAttribute('data-material');
        const dims = card.getAttribute('data-dimensions');
        const weight = card.getAttribute('data-weight');
        const loc = card.getAttribute('data-location');
        const desc = card.getAttribute('data-desc');
        const imgSrc = card.querySelector('.exhibit-image').getAttribute('src');

        // Load image source
        lightboxImg.setAttribute('src', imgSrc);
        zoomLevel = 1;
        applyZoom();

        // Create specs diagnostic list (grounded architectural parameters)
        lightboxSpecsContainer.innerHTML = `
            <div class="lightbox-spec-group">
                <span class="lbl">PROJECT CODE:</span>
                <span class="val-mono">${id}</span>
            </div>
            <div class="lightbox-spec-group">
                <span class="lbl">NOMINAL TITLE:</span>
                <span class="val">${title}</span>
            </div>
            <div class="lightbox-spec-group">
                <span class="lbl">MATERIAL CONSTITUENTS:</span>
                <span class="val">${mat}</span>
            </div>
            <div class="lightbox-spec-group">
                <span class="lbl">PHYSICAL DIMENSIONS:</span>
                <span class="val">${dims}</span>
            </div>
            <div class="lightbox-spec-group">
                <span class="lbl">TOTAL MASS:</span>
                <span class="val">${weight}</span>
            </div>
            <div class="lightbox-spec-group">
                <span class="lbl">EXHIBITION LOCATION:</span>
                <span class="val">${loc}</span>
            </div>
            <div class="lightbox-spec-group">
                <span class="lbl">PROJECT DESCRIPTION:</span>
                <span class="val" style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4;">${desc}</span>
            </div>
        `;

        // Open modal
        lightboxModal.style.display = 'block';
    }

    telemetryButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.exhibit-card');
            openExhibitDiagnostics(card);
        });
    });

    cardMediaViews.forEach(media => {
        media.addEventListener('click', (e) => {
            const card = media.closest('.exhibit-card');
            openExhibitDiagnostics(card);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightboxModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.style.display = 'none';
        }
    });

    // -------------------------------------------------------------
    // 4. SECURE INTAKE FORM (AJAX & PROGRESS STREAM)
    // -------------------------------------------------------------
    const contactForm = document.getElementById('tactical-contact-form');
    const logScreen = document.getElementById('log-screen');

    if (contactForm && logScreen) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            logScreen.innerHTML = '';
            addLogLine('> Connecting to studio server...', 'info-line');
            
            const formData = {
                name: document.getElementById('name').value,
                organization: document.getElementById('organization').value,
                email: document.getElementById('email').value,
                exhibit_interest: document.getElementById('exhibit_interest').value,
                message: document.getElementById('message').value
            };

            // Stage 1: Validation
            setTimeout(() => {
                addLogLine('> Project inquiry parameters compiled.', 'info-line');
                addLogLine('> Transmitting manifest payload to database...', 'info-line');
                
                // Stage 2: Submit
                setTimeout(() => {
                    fetch('/api/contact', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(formData),
                    })
                    .then(response => {
                        if (response.status === 404) {
                            throw new Error("STATIC_FALLBACK");
                        }
                        return response.json().then(data => ({ status: response.status, body: data }));
                    })
                    .then(res => {
                        if (res.status === 200) {
                            addLogLine(`> Manifest registered: ${res.body.transmission_id}`, 'success-line');
                            addLogLine(`> Studio response: "${res.body.message}"`, 'success-line');
                            addLogLine(`> Session completed. Awaiting client review.`, 'info-line');
                            contactForm.reset();
                        } else {
                            addLogLine(`> Submission rejected: ${res.body.message}`, 'error-line');
                        }
                    })
                    .catch(err => {
                        if (err.message === "STATIC_FALLBACK" || window.location.hostname.includes("github.io") || window.location.protocol === "file:") {
                            // Simulated response for static hosting environments
                            const transmissionId = "PRJ-" + Math.random().toString(16).substr(2, 8).toUpperCase();
                            setTimeout(() => {
                                addLogLine(`> Manifest registered: ${transmissionId} (Static Demo Mode)`, 'success-line');
                                addLogLine(`> Studio response: "Project brief registered. Thank you, ${formData.name}. A studio designer will establish contact shortly."`, 'success-line');
                                addLogLine(`> Session completed. Awaiting client review.`, 'info-line');
                                contactForm.reset();
                            }, 500);
                        } else {
                            addLogLine(`> Connection error: ${err.message}`, 'error-line');
                        }
                    });

                }, 1000);
            }, 800);
        });

        function addLogLine(text, cssClass) {
            const line = document.createElement('div');
            line.className = `log-line ${cssClass}`;
            line.textContent = text;
            logScreen.appendChild(line);
            logScreen.scrollTop = logScreen.scrollHeight;
        }
    }
});
