// Calorie Tracker PWA
class CalorieTracker {
    constructor() {
        this.foods = [];
        this.currentDate = this.getCurrentDate();
        this.init();
    }

    init() {
        this.displayDate();
        this.loadData();
        this.setupEventListeners();
        this.updateStats();
        this.renderFoodList();
    }

    getCurrentDate() {
        const today = new Date();
        return today.toISOString().split('T')[0]; // YYYY-MM-DD format
    }

    displayDate() {
        const dateDisplay = document.getElementById('dateDisplay');
        const today = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateDisplay.textContent = today.toLocaleDateString('en-US', options);
    }

    setupEventListeners() {
        const form = document.getElementById('foodForm');
        form.addEventListener('submit', (e) => this.handleAddFood(e));

        const clearAllBtn = document.getElementById('clearAllBtn');
        clearAllBtn.addEventListener('click', () => this.clearAll());
    }

    handleAddFood(e) {
        e.preventDefault();
        
        const foodNameInput = document.getElementById('foodName');
        const caloriesInput = document.getElementById('calories');

        const foodName = foodNameInput.value.trim();
        const calories = parseInt(caloriesInput.value);

        if (!foodName || isNaN(calories) || calories < 0) {
            return;
        }

        const food = {
            id: Date.now(),
            name: foodName,
            calories: calories,
            date: this.currentDate,
            timestamp: Date.now()
        };

        this.foods.push(food);
        this.saveData();
        this.updateStats();
        this.renderFoodList();
        
        // Reset form
        foodNameInput.value = '';
        caloriesInput.value = '';
        foodNameInput.focus();
    }

    removeFood(id) {
        this.foods = this.foods.filter(food => food.id !== id);
        this.saveData();
        this.updateStats();
        this.renderFoodList();
    }

    clearAll() {
        if (confirm('Are you sure you want to clear all food items for today?')) {
            this.foods = [];
            this.saveData();
            this.updateStats();
            this.renderFoodList();
        }
    }

    updateStats() {
        const totalCalories = this.foods.reduce((sum, food) => sum + food.calories, 0);
        const itemCount = this.foods.length;

        document.getElementById('totalCalories').textContent = totalCalories.toLocaleString();
        document.getElementById('itemCount').textContent = itemCount;

        // Show/hide clear all button
        const clearAllBtn = document.getElementById('clearAllBtn');
        clearAllBtn.style.display = itemCount > 0 ? 'block' : 'none';
    }

    renderFoodList() {
        const foodList = document.getElementById('foodList');
        const emptyState = document.getElementById('emptyState');

        if (this.foods.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        // Filter foods for today and sort by timestamp (newest first)
        const todayFoods = this.foods
            .filter(food => food.date === this.currentDate)
            .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

        foodList.innerHTML = todayFoods.map(food => `
            <div class="food-item">
                <div class="food-info">
                    <div class="food-name">${this.escapeHtml(food.name)}</div>
                    <div class="food-calories">${food.calories.toLocaleString()} calories</div>
                    <div class="food-timestamp">${this.formatTimestamp(food.timestamp)}</div>
                </div>
                <button class="btn btn-danger" onclick="tracker.removeFood(${food.id})">
                    Remove
                </button>
            </div>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    formatTimestamp(timestamp) {
        if (!timestamp) return '';
        
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        
        // Show relative time if less than 24 hours, otherwise show actual time
        if (diffMins < 1) {
            return 'Just now';
        } else if (diffMins < 60) {
            return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
        } else if (diffHours < 24) {
            return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
        } else {
            // Show time in 12-hour format
            const hours = date.getHours();
            const minutes = date.getMinutes();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes.toString().padStart(2, '0');
            return `${displayHours}:${displayMinutes} ${ampm}`;
        }
    }

    saveData() {
        try {
            // Save all foods (for potential future multi-day tracking)
            localStorage.setItem('calorieTracker_foods', JSON.stringify(this.foods));
            localStorage.setItem('calorieTracker_lastDate', this.currentDate);
        } catch (e) {
            console.error('Error saving data:', e);
        }
    }

    loadData() {
        try {
            const savedFoods = localStorage.getItem('calorieTracker_foods');
            const lastDate = localStorage.getItem('calorieTracker_lastDate');

            if (savedFoods) {
                this.foods = JSON.parse(savedFoods);
                
                // If it's a new day, optionally clear old data or keep it for history
                // For now, we'll keep all data but only show today's items
                if (lastDate && lastDate !== this.currentDate) {
                    // You could add logic here to archive or clear old data
                }
            }
        } catch (e) {
            console.error('Error loading data:', e);
            this.foods = [];
        }
    }
}

// Initialize the tracker when DOM is loaded
let tracker;
document.addEventListener('DOMContentLoaded', () => {
    tracker = new CalorieTracker();
});
