document.addEventListener('DOMContentLoaded', () => {
    // Menu burger
    const menuToggle = document.querySelector('.ananas');
    const navLinks = document.getElementById('orange');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('pommier');
            menuToggle.classList.toggle('poirier', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('pommier');
                menuToggle.classList.remove('poirier');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (event) => {
            if (!event.target.closest('.banane')) {
                navLinks.classList.remove('pommier');
                menuToggle.classList.remove('poirier');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                navLinks.classList.remove('pommier');
                menuToggle.classList.remove('poirier');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Changement de prise (Prise 1 / Prise 2)
    const buttons = document.querySelectorAll('.mandarine');
    const viewer = document.getElementById('ramboutan');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('fraise'));
            btn.classList.add('fraise');
            if (viewer) {
                viewer.style.backgroundImage = `url('${btn.dataset.img}')`;
            }
            const valSurface = document.getElementById('durian');
            const valRes = document.getElementById('salak');
            const valCouv = document.getElementById('mangoustan');
            if (valSurface) valSurface.textContent = btn.dataset.surface;
            if (valRes) valRes.textContent = btn.dataset.res;
            if (valCouv) valCouv.textContent = btn.dataset.couv;
        });
    });

    // Navigation rapide des sous-onglets
    document.querySelectorAll('.baobab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.baobab').forEach(t => t.classList.remove('fraise'));
            tab.classList.add('fraise');
            const targetEl = document.querySelector(tab.dataset.target);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Contrôles de zoom visuels sur la visionneuse
    let zoomLevel = 100;
    const zoomInBtn = document.getElementById('citronvert');
    const zoomOutBtn = document.getElementById('bergamote');
    const zoomResetBtn = document.getElementById('yuzu');

    function applyZoom() {
        if (!viewer) return;
        viewer.style.backgroundSize = zoomLevel === 100 ? 'cover' : `${zoomLevel}% auto`;
    }

    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
            zoomLevel = Math.min(180, zoomLevel + 20);
            applyZoom();
        });
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
            zoomLevel = Math.max(100, zoomLevel - 20);
            applyZoom();
        });
    }

    if (zoomResetBtn) {
        zoomResetBtn.addEventListener('click', () => {
            zoomLevel = 100;
            applyZoom();
        });
    }
});