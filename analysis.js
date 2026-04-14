document.addEventListener('DOMContentLoaded', () => {
    // ---- 1. Parse URL Parameters ----
    const urlParams = new URLSearchParams(window.location.search);
    let currentInterval = urlParams.get('interval') || '15';
    let currentSymbol = urlParams.get('symbol') || 'BINANCE:BTCUSD';

    // ---- 2. UI Elements ----
    const titleEl = document.getElementById('page-title');
    const symbolInput = document.getElementById('symbol-input');
    const backBtn = document.getElementById('btn-back');
    const indicatorToggles = document.querySelectorAll('.indicator-toggle');

    // Make Title Human Readable
    function formatIntervalName(intv) {
        if (intv === '1') return "1 Minute";
        if (intv === '5') return "5 Minutes";
        if (intv === '15') return "15 Minutes";
        if (intv === '30') return "30 Minutes";
        if (intv === '60') return "1 Hour";
        if (intv === '240') return "4 Hours";
        if (intv === 'D' || intv === '1D') return "1 Day";
        if (intv === 'W' || intv === '1W') return "1 Week";
        if (intv === 'M' || intv === '1M') return "1 Month";
        return intv + " Timeframe";
    }

    titleEl.innerText = `Time Frame Analysis : ${formatIntervalName(currentInterval)}`;
    symbolInput.value = currentSymbol;

    // Back Button
    backBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });

    // Symbol Change on Enter
    symbolInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const newSymbol = symbolInput.value.trim().toUpperCase();
            if (newSymbol) {
                currentSymbol = newSymbol;
                updateUrlAndReload();
            }
        }
    });

    // ---- 3. TradingView Widget Initialization ----
    let activeStudies = ["Volume@tv-basicstudies"]; // Default

    function renderWidget() {
        // Clear container to prevent duplicate iframes
        const container = document.getElementById('tv_chart_container');
        container.innerHTML = '';

        new TradingView.widget({
            "autosize": true,
            "symbol": currentSymbol,
            "interval": currentInterval,
            "timezone": "Etc/UTC",
            "theme": "dark",
            "style": "1",
            "locale": "en",
            "enable_publishing": false,
            "backgroundColor": "#1e293b",
            "gridColor": "rgba(51, 65, 85, 0.4)",
            "hide_top_toolbar": false, // Enable top toolbar on Fullscreen!
            "allow_symbol_change": true, // Allow changing symbol inside widget
            "save_image": false,
            "container_id": "tv_chart_container",
            "toolbar_bg": "#1e293b",
            "studies": activeStudies
        });
    }

    // Read toggles to update active studies and re-render
    function updateStudiesAndRender() {
        activeStudies = ["Volume@tv-basicstudies"]; // Reset to base
        indicatorToggles.forEach(toggle => {
            if (toggle.checked) {
                const indicatorString = toggle.getAttribute('data-indicator');
                if (indicatorString) activeStudies.push(indicatorString);
            }
        });
        renderWidget();
    }

    indicatorToggles.forEach(toggle => {
        toggle.addEventListener('change', () => {
            updateStudiesAndRender();
        });
    });

    function updateUrlAndReload() {
        // Update URL to make it shareable, then re-render
        const newUrl = `${window.location.pathname}?interval=${currentInterval}&symbol=${encodeURIComponent(currentSymbol)}`;
        window.history.pushState({path: newUrl}, '', newUrl);
        renderWidget();
    }

    // Initial Render
    renderWidget();
});
