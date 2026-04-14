document.addEventListener('DOMContentLoaded', () => {
    // กำหนดค่าเริ่มต้น
    const defaultAsset = "AAPL"; 
    
    // ตั้งค่า Timeframes และ Container IDs
    const timeframes = [
        { id: "chart-1m", interval: "1" },
        { id: "chart-5m", interval: "5" },
        { id: "chart-15m", interval: "15" },
        { id: "chart-1h", interval: "60" },
        { id: "chart-4h", interval: "240" }
    ];

    const currentAssetTitle = document.getElementById('current-asset-title');
    const navItems = document.querySelectorAll('.nav-item');

    // ฟังก์ชันสร้าง TradingView Widget
    function spawnChart(containerId, symbol, interval) {
        // ล้างข้อมูลเก่าออกถ้ามี
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        
        new TradingView.widget({
            "autosize": true,
            "symbol": symbol,
            "interval": interval,
            "timezone": "Asia/Bangkok",
            "theme": "dark",
            "style": "1", // 1 = Candles
            "locale": "th_TH",
            "enable_publishing": false,
            "backgroundColor": "#1e293b", // Matches var(--bg-card)
            "gridColor": "rgba(51, 65, 85, 0.4)", // Matches var(--border-color)
            "hide_top_toolbar": true, // ซ่อนแถบเครื่องมือด้านบนเพื่อความสะอาดตา
            "hide_legend": false,
            "save_image": false,
            "container_id": containerId,
            "toolbar_bg": "#1e293b",
            "studies": [
                "Volume@tv-basicstudies" // แหนบ Volume เข้าไปเป็น default details
            ]
        });
    }

    // ฟังก์ชันสำหรับ Load Asset ทั้ง 5 ไทม์เฟรม
    function loadAsset(symbol, displayName) {
        currentAssetTitle.innerText = `Current Asset: ${displayName}`;
        
        timeframes.forEach(tf => {
            spawnChart(tf.id, symbol, tf.interval);
        });
    }

    // Event Listener สำหรับเมนู 
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // ลบ active class จากทุกอัน
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // เพิ่ม active class ให้ตัวที่กด
            this.classList.add('active');
            
            const selectedSymbol = this.getAttribute('data-asset');
            const displayName = this.querySelector('span').innerText;
            
            loadAsset(selectedSymbol, displayName);
        });
    });

    // Event Listener สำหรับ Clickable Headers เข้าสู่ Fullscreen Analysis
    const clickableHeaders = document.querySelectorAll('.clickable-header');
    clickableHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const interval = this.getAttribute('data-interval');
            const activeNav = document.querySelector('.nav-item.active');
            const symbol = activeNav ? activeNav.getAttribute('data-asset') : 'AAPL';
            
            // เปลี่ยนเส้นทางไปยังหน้า Analysis พร้อมส่ง parameters
            window.location.href = `analysis.html?interval=${interval}&symbol=${encodeURIComponent(symbol)}`;
        });
    });

    // เริ่มทำงานครั้งแรกโดยใช้ Default Asset
    loadAsset(defaultAsset, "Stocks (AAPL)");
});
