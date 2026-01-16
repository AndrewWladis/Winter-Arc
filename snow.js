// Snow effect for Winter Arc
class SnowEffect {
    constructor() {
        this.container = document.getElementById('snow-container');
        this.snowflakes = [];
        this.maxSnowflakes = 50;
        this.init();
    }

    init() {
        if (!this.container) return;
        
        this.createSnowflakes();
        this.animate();
    }

    createSnowflakes() {
        const snowflakeSymbols = ['❄', '❅', '❆', '✻', '✼', '✾', '✽'];
        
        for (let i = 0; i < this.maxSnowflakes; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.textContent = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
            
            // Random properties
            const size = Math.random() * 0.8 + 0.5; // 0.5 to 1.3em
            const left = Math.random() * 100; // 0 to 100%
            const duration = Math.random() * 10 + 10; // 10 to 20 seconds
            const delay = Math.random() * 5; // 0 to 5 seconds
            const drift = (Math.random() - 0.5) * 100; // -50 to 50px
            
            snowflake.style.left = left + '%';
            snowflake.style.fontSize = size + 'em';
            snowflake.style.animationDuration = duration + 's';
            snowflake.style.animationDelay = delay + 's';
            snowflake.style.setProperty('--drift', drift + 'px');
            snowflake.style.opacity = Math.random() * 0.5 + 0.5; // 0.5 to 1
            
            this.container.appendChild(snowflake);
            this.snowflakes.push(snowflake);
        }
    }

    animate() {
        // Continuously create new snowflakes as old ones fall
        setInterval(() => {
            // Remove snowflakes that are off screen
            this.snowflakes = this.snowflakes.filter(snowflake => {
                const rect = snowflake.getBoundingClientRect();
                if (rect.top > window.innerHeight) {
                    snowflake.remove();
                    return false;
                }
                return true;
            });

            // Add new snowflakes if needed
            if (this.snowflakes.length < this.maxSnowflakes) {
                const snowflakeSymbols = ['❄', '❅', '❆', '✻', '✼', '✾', '✽'];
                const snowflake = document.createElement('div');
                snowflake.className = 'snowflake';
                snowflake.textContent = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
                
                const size = Math.random() * 0.8 + 0.5;
                const left = Math.random() * 100;
                const duration = Math.random() * 10 + 10;
                const drift = (Math.random() - 0.5) * 100;
                
                snowflake.style.left = left + '%';
                snowflake.style.fontSize = size + 'em';
                snowflake.style.animationDuration = duration + 's';
                snowflake.style.animationDelay = '0s';
                snowflake.style.setProperty('--drift', drift + 'px');
                snowflake.style.opacity = Math.random() * 0.5 + 0.5;
                
                this.container.appendChild(snowflake);
                this.snowflakes.push(snowflake);
            }
        }, 1000);
    }
}

// Initialize snow effect when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SnowEffect();
});
