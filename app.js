class LiveInventoryApp {//for encapsulate all data i have written this
    varructor() {//run automatically when I create a new instance of the class
        this.currentUser = null;
        this.portfolio = [];
        this.tradeHistory = [];
        this.users = [];
        this.init();
    }
// I have written init() that as soon as create a object and make use simple
    init() {
        this.loadData();
        this.setupEventListeners();
        this.updateUI();
        this.simulateInventoryData();
        this.loadRecentActivity();
    }

    loadData() {
        // Load users from localStorage
        var savedUsers = localStorage.getItem('liveInventoryUsers');
        if (savedUsers) {
            this.users = JSON.parse(savedUsers);
        } else {
            // Add some default users
            this.users = [
                {
                    email: 'demo@liveinventory.com',
                    password: 'demo123',
                    name: 'Demo User',
                    phone: '+1 (555) 123-4567',
                    location: 'New York, NY',
                    balance: 10000.00,
                    totalTrades: 0,
                    successRate: 0
                },
                {
                    email: 'student@test.com',
                    password: 'student123',
                    name: 'Test Student',
                    phone: '+1 (555) 999-8888',
                    location: 'Los Angeles, CA',
                    balance: 5000.00,
                    totalTrades: 0,
                    successRate: 0
                }
            ];
            this.saveUsers();
        }

        // Load current user
        var savedUser = localStorage.getItem('liveInventoryUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }

        // Load portfolio and history
        var savedPortfolio = localStorage.getItem('liveInventoryPortfolio');
        var savedHistory = localStorage.getItem('liveInventoryHistory');

        if (savedPortfolio) {
            this.portfolio = JSON.parse(savedPortfolio);
        }

        if (savedHistory) {
            this.tradeHistory = JSON.parse(savedHistory);
        }
    }

    saveData() {
        if (this.currentUser) {
            localStorage.setItem('liveInventoryUser', JSON.stringify(this.currentUser));
        }
        localStorage.setItem('liveInventoryPortfolio', JSON.stringify(this.portfolio));
        localStorage.setItem('liveInventoryHistory', JSON.stringify(this.tradeHistory));
    }

    saveUsers() {
        localStorage.setItem('liveInventoryUsers', JSON.stringify(this.users));
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToSection(e.target.getAttribute('href').substring(1));
            });
        });

        // Login button
        var loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                this.showLoginModal();
            });
        }

        // Form inputs
        var tradeQuantity = document.getElementById('tradeQuantity');
        var tradePrice = document.getElementById('tradePrice');
        if (tradeQuantity) {
            tradeQuantity.addEventListener('input', () => {
                this.calculateTradeTotal();
            });
        }
        if (tradePrice) {
            tradePrice.addEventListener('input', () => {
                this.calculateTradeTotal();
            });
        }

        // Search
        var stockSearch = document.getElementById('stockSearch');
        if (stockSearch) {
            stockSearch.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchStock();
                }
            });
        }

        // Card formatting
        var cardNumber = document.getElementById('cardNumber');
        var expiryDate = document.getElementById('expiryDate');
        var cvv = document.getElementById('cvv');
        
        if (cardNumber) {
            cardNumber.addEventListener('input', (e) => {
                this.formatCardNumber(e.target);
            });
        }
        if (expiryDate) {
            expiryDate.addEventListener('input', (e) => {
                this.formatExpiryDate(e.target);
            });
        }
        if (cvv) {
            cvv.addEventListener('input', (e) => {
                this.formatCVV(e.target);
            });
        }
    }

    showLandingPage() {
        document.getElementById('landingPage').classList.add('active');
        document.getElementById('mainApp').classList.remove('active');
    }

    showMainApp() {
        document.getElementById('landingPage').classList.remove('active');
        document.getElementById('mainApp').classList.add('active');
    }

    showLoginModal() {
        document.getElementById('loginModal').style.display = 'block';
    }

    closeLoginModal() {
        document.getElementById('loginModal').style.display = 'none';
    }

    showSignupModal() {
        document.getElementById('signupModal').style.display = 'block';
    }

    closeSignupModal() {
        document.getElementById('signupModal').style.display = 'none';
    }

    handleLogin = function() {
        var email = document.getElementById('loginEmail').value;
        var password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            Swal.fire('Error', 'Please fill in all fields', 'error');
            return;
        }

        // Check if user exists
        var user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            this.saveData();
            this.closeLoginModal();
            this.showMainApp();
            this.updateUI();
            Swal.fire('Success!', `Welcome back, ${user.name}!`, 'success');
        } else {
            Swal.fire('Error', 'Wrong email or password. Try demo@liveinventory.com / demo123', 'error');
        }
    }

    handleSignup = function() {
        var name = document.getElementById('signupName').value;
        var email = document.getElementById('signupEmail').value;
        var password = document.getElementById('signupPassword').value;
        var confirmPassword = document.getElementById('signupConfirmPassword').value;

        if (!name || !email || !password || !confirmPassword) {
            Swal.fire('Error', 'Please fill in all fields', 'error');
            return;
        }

        if (password !== confirmPassword) {
            Swal.fire('Error', 'Passwords do not match', 'error');
            return;
        }

        // Check if user already exists
        if (this.users.find(u => u.email === email)) {
            Swal.fire('Error', 'User with this email already exists', 'error');
            return;
        }

        // Create new user
        var newUser = {
            email,
            password,
            name,
            phone: '+1 (555) 000-0000',
            location: 'Unknown',
            balance: 5000.00,
            totalTrades: 0,
            successRate: 0
        };

        this.users.push(newUser);
        this.currentUser = newUser;
        this.saveUsers();
        this.saveData();
        this.closeSignupModal();
        this.showMainApp();
        this.updateUI();

        Swal.fire('Success!', `Account created! Welcome, ${name}!`, 'success');
    }

    showDemo() {
        Swal.fire({
            title: 'My Inventory Demo',
            html: `
                <div style="text-align: center;">
                    <i class="fas fa-boxes fa-4x" style="color: #4CAF50; margin-bottom: 1rem;"></i>
                    <p>This is my demo website!</p>
                    <p style="font-size: 0.9rem; color: #666;">Click "Try It Out" to make an account</p>
                </div>
            `,
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: 'Try It Out',
            cancelButtonText: 'Later',
            confirmButtonColor: '#4CAF50'
        }).then((result) => {
            if (result.isConfirmed) {
                this.showSignupModal();
            }
        });
    }

    navigateToSection(sectionId) {
        document.querySelectorAll('section').forEach(section => {
            section.classList.remove('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
        });

        document.getElementById(sectionId).classList.add('active');
        document.querySelector(`[href="#${sectionId}"]`).classList.add('active');

        if (sectionId === 'portfolio') {
            this.updatePortfolio();
        }
    }

    openTradeModal(type) {
        this.currentTradeType = type;
        var modal = document.getElementById('tradeModal');
        var title = document.getElementById('tradeModalTitle');
        var confirmBtn = document.getElementById('confirmTradeBtn');

        if (type === 'buy') {
            title.textContent = 'Add Item';
            confirmBtn.textContent = 'Add Item';
        } else {
            title.textContent = 'Remove Item';
            confirmBtn.textContent = 'Remove Item';
        }

        document.getElementById('tradeSymbol').value = '';
        document.getElementById('tradeQuantity').value = '1';
        document.getElementById('tradePrice').value = '';
        document.getElementById('tradeTotal').textContent = '$0.00';

        modal.style.display = 'block';
    }

    closeTradeModal() {
        document.getElementById('tradeModal').style.display = 'none';
    }

    calculateTradeTotal() {
        var quantity = parseInt(document.getElementById('tradeQuantity').value) || 0;
        var price = parseFloat(document.getElementById('tradePrice').value) || 0;
        var total = quantity * price;
        document.getElementById('tradeTotal').textContent = `$${total.toFixed(2)}`;
    }

    confirmTrade() {
        var itemName = document.getElementById('tradeSymbol').value;
        var quantity = parseInt(document.getElementById('tradeQuantity').value);
        var price = parseFloat(document.getElementById('tradePrice').value);
        var total = quantity * price;

        if (!itemName || !quantity || !price) {
            Swal.fire('Error', 'Please fill in all fields', 'error');
            return;
        }

        if (this.currentTradeType === 'buy') {
            if (total > this.currentUser.balance) {
                Swal.fire('Error', 'You don\'t have enough money for this', 'error');
                return;
            }

            this.executeBuyTrade(itemName, quantity, price, total);
        } else {
            var holding = this.portfolio.find(h => h.symbol === itemName);
            if (!holding || holding.quantity < quantity) {
                Swal.fire('Error', 'You don\'t have enough items to remove', 'error');
                return;
            }

            this.executeSellTrade(itemName, quantity, price, total);
        }
    }

    executeBuyTrade(itemName, quantity, price, total) {
        this.currentUser.balance -= total;
        this.currentUser.totalTrades++;

        var existingHolding = this.portfolio.find(h => h.symbol === itemName);
        if (existingHolding) {
            var newTotalCost = existingHolding.totalCost + total;
            var newQuantity = existingHolding.quantity + quantity;
            existingHolding.avgPrice = newTotalCost / newQuantity;
            existingHolding.quantity = newQuantity;
            existingHolding.totalCost = newTotalCost;
        } else {
            this.portfolio.push({
                symbol: itemName,
                quantity,
                avgPrice: price,
                totalCost: total,
                purchaseDate: new Date().toISOString()
            });
        }

        this.addTradeToHistory('buy', itemName, quantity, price, total);
        this.saveData();
        this.updateUI();
        this.closeTradeModal();

        Swal.fire('Success!', `Added ${quantity} ${itemName} to inventory`, 'success');
    }

    executeSellTrade(itemName, quantity, price, total) {
        this.currentUser.balance += total;
        this.currentUser.totalTrades++;

        var holding = this.portfolio.find(h => h.symbol === itemName);
        holding.quantity -= quantity;
        holding.totalCost = holding.quantity * holding.avgPrice;

        if (holding.quantity === 0) {
            this.portfolio = this.portfolio.filter(h => h.symbol !== itemName);
        }

        this.addTradeToHistory('sell', itemName, quantity, price, total);
        this.saveData();
        this.updateUI();
        this.closeTradeModal();

        Swal.fire('Success!', `Removed ${quantity} ${itemName} from inventory`, 'success');
    }

    addTradeToHistory(type, itemName, quantity, price, total) {
        this.tradeHistory.unshift({
            type,
            symbol: itemName,
            quantity,
            price,
            total,
            timestamp: new Date().toISOString()
        });

        if (this.tradeHistory.length > 50) {
            this.tradeHistory = this.tradeHistory.slice(0, 50);
        }
    }

    searchStock() {
        var query = document.getElementById('stockSearch').value.trim();
        if (!query) {
            Swal.fire('Error', 'Please enter an item name', 'error');
            return;
        }

        this.simulateItemSearch(query);
    }

    simulateItemSearch(itemName) {
        var mockItems = [
            { name: 'Laptop', category: 'Electronics', price: 899.99, stock: 15, status: 'In Stock' },
            { name: 'Office Chair', category: 'Furniture', price: 199.99, stock: 8, status: 'Low Stock' },
            { name: 'Smartphone', category: 'Electronics', price: 699.99, stock: 25, status: 'In Stock' },
            { name: 'Desk', category: 'Furniture', price: 299.99, stock: 12, status: 'In Stock' },
            { name: 'Printer', category: 'Office Equipment', price: 149.99, stock: 0, status: 'Out of Stock' }
        ];

        var item = mockItems.find(i => i.name.toLowerCase().includes(itemName.toLowerCase()));
        if (item) {
            this.displayItemResult(item);
        } else {
            this.displayItemResult({
                name: itemName,
                category: 'General',
                price: Math.random() * 500 + 50,
                stock: Math.floor(Math.random() * 20),
                status: Math.random() > 0.8 ? 'Out of Stock' : 'In Stock'
            });
        }
    }

    displayItemResult(item) {
        var resultsContainer = document.getElementById('stockResults');
        var statusClass = item.status === 'In Stock' ? 'positive' : item.status === 'Low Stock' ? 'warning' : 'negative';

        resultsContainer.innerHTML = `
            <div class="stock-card">
                <div class="stock-header">
                    <div>
                        <div class="stock-symbol">${item.name}</div>
                        <div style="color: #666; font-size: 0.9rem;">${item.category}</div>
                    </div>
                    <div>
                        <div class="stock-price">$${item.price.toFixed(2)}</div>
                        <div class="stock-change ${statusClass}">
                            ${item.status} (${item.stock} available)
                        </div>
                    </div>
                </div>
                <div class="stock-actions">
                    <button class="action-btn primary" onclick="app.openTradeModal('buy')">
                        <i class="fas fa-plus"></i> Add
                    </button>
                    <button class="action-btn secondary" onclick="app.openTradeModal('sell')">
                        <i class="fas fa-minus"></i> Remove
                    </button>
                </div>
            </div>
        `;
    }

    updateUI() {
        if (!this.currentUser) return;

        var userBalance = document.getElementById('userBalance');
        var profileBalance = document.getElementById('profileBalance');
        var totalTrades = document.getElementById('totalTrades');
        var successRate = document.getElementById('successRate');
        var userName = document.getElementById('userName');
        var userEmail = document.getElementById('userEmail');
        var userPhone = document.getElementById('userPhone');
        var fullName = document.getElementById('fullName');
        var email = document.getElementById('email');
        var phone = document.getElementById('phone');

        if (userBalance) userBalance.textContent = this.currentUser.balance.toFixed(2);
        if (profileBalance) profileBalance.textContent = `$${this.currentUser.balance.toFixed(2)}`;
        if (totalTrades) totalTrades.textContent = this.currentUser.totalTrades;
        if (successRate) successRate.textContent = `${this.currentUser.successRate}%`;
        if (userName) userName.textContent = this.currentUser.name;
        if (userEmail) userEmail.textContent = this.currentUser.email;
        if (userPhone) userPhone.textContent = this.currentUser.phone;
        if (fullName) fullName.value = this.currentUser.name;
        if (email) email.value = this.currentUser.email;
        if (phone) phone.value = this.currentUser.phone;
        
        this.updatePortfolio();
        this.loadRecentActivity();
    }

    updatePortfolio() {
        var holdingsContainer = document.getElementById('portfolioHoldings');
        var totalValueElement = document.getElementById('totalPortfolioValue');
        var totalGainElement = document.getElementById('totalGainLoss');

        if (!holdingsContainer) return;

        if (this.portfolio.length === 0) {
            holdingsContainer.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: #666;">
                    <i class="fas fa-boxes" style="font-size: 3rem; margin-bottom: 1rem; color: #ccc;"></i>
                    <h3>No Items Yet</h3>
                    <p>Add some items to your inventory!</p>
                </div>
            `;
            if (totalValueElement) totalValueElement.textContent = '0';
            if (totalGainElement) totalGainElement.textContent = '$0.00';
            return;
        }

        let totalItems = 0;
        let totalValue = 0;

        var holdingsHTML = this.portfolio.map(holding => {
            var currentPrice = this.getCurrentItemPrice(holding.symbol);
            var currentValue = holding.quantity * currentPrice;
            var gain = currentValue - holding.totalCost;
            var gainPercent = (gain / holding.totalCost) * 100;

            totalItems += holding.quantity;
            totalValue += currentValue;

            return `
                <div class="holding-item">
                    <div class="holding-info">
                        <div class="holding-symbol">${holding.symbol}</div>
                        <div class="holding-details">
                            ${holding.quantity} items @ $${holding.avgPrice.toFixed(2)} avg
                        </div>
                    </div>
                    <div class="holding-value">
                        <div class="holding-amount">$${currentValue.toFixed(2)}</div>
                        <div class="holding-gain ${gain >= 0 ? 'positive' : 'negative'}">
                            ${gain >= 0 ? '+' : ''}$${gain.toFixed(2)} (${gainPercent >= 0 ? '+' : ''}${gainPercent.toFixed(2)}%)
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        holdingsContainer.innerHTML = holdingsHTML;
        if (totalValueElement) totalValueElement.textContent = totalItems;
        if (totalGainElement) totalGainElement.textContent = `$${totalValue.toFixed(2)}`;
    }

    getCurrentItemPrice(itemName) {
        var basePrices = {
            'Laptop': 899.99,
            'Office Chair': 199.99,
            'Smartphone': 699.99,
            'Desk': 299.99,
            'Printer': 149.99
        };

        var basePrice = basePrices[itemName] || 100;
        return basePrice + (Math.random() - 0.5) * 20;
    }

    loadRecentActivity() {
        var activityContainer = document.getElementById('recentActivity');
        if (!activityContainer) return;
        
        if (this.tradeHistory.length === 0) {
            activityContainer.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #666;">
                    <p>No recent activity</p>
                </div>
            `;
            return;
        }

        var recentActivity = this.tradeHistory.slice(0, 5);
        var activityHTML = recentActivity.map(activity => {
            var date = new Date(activity.timestamp).toLocaleDateString();
            var time = new Date(activity.timestamp).toLocaleTimeString();
            var typeIcon = activity.type === 'buy' ? 'fa-plus' : 'fa-minus';
            var typeColor = activity.type === 'buy' ? '#4CAF50' : '#f44336';

            return `
                <div class="activity-item">
                    <i class="fas ${typeIcon}" style="color: ${typeColor}; margin-right: 0.5rem;"></i>
                    ${activity.type.toUpperCase()} ${activity.quantity} ${activity.symbol} @ $${activity.price.toFixed(2)}
                    <br><small style="color: #999;">${date} ${time}</small>
                </div>
            `;
        }).join('');

        activityContainer.innerHTML = activityHTML;
    }

    simulateInventoryData() {
        var updateInventoryData = () => {
            var totalItems = 1234 + Math.floor(Math.random() * 50);
            var lowStock = 45 + Math.floor(Math.random() * 10);
            var outOfStock = 12 + Math.floor(Math.random() * 5);

            var totalItemsEl = document.getElementById('totalItems');
            var lowStockEl = document.getElementById('lowStock');
            var outOfStockEl = document.getElementById('outOfStock');

            if (totalItemsEl) totalItemsEl.textContent = totalItems.toLocaleString();
            if (lowStockEl) lowStockEl.textContent = lowStock;
            if (outOfStockEl) outOfStockEl.textContent = outOfStock;

            var totalItemsChange = document.querySelector('#totalItems')?.nextElementSibling;
            var lowStockChange = document.querySelector('#lowStock')?.nextElementSibling;
            var outOfStockChange = document.querySelector('#outOfStock')?.nextElementSibling;

            if (totalItemsChange) {
                var totalChange = Math.floor(Math.random() * 50);
                totalItemsChange.textContent = `+${totalChange}`;
                totalItemsChange.className = 'stat-change positive';
            }

            if (lowStockChange) {
                var lowChange = Math.floor(Math.random() * 10) - 5;
                lowStockChange.textContent = lowChange >= 0 ? `+${lowChange}` : `${lowChange}`;
                lowStockChange.className = `stat-change ${lowChange >= 0 ? 'positive' : 'negative'}`;
            }

            if (outOfStockChange) {
                var outChange = Math.floor(Math.random() * 5);
                outOfStockChange.textContent = `+${outChange}`;
                outOfStockChange.className = 'stat-change negative';
            }
        };

        updateInventoryData();
        setInterval(updateInventoryData, 15000);
    }

    showPortfolio() {
        this.navigateToSection('portfolio');
    }

    saveProfile() {
        var fullName = document.getElementById('fullName').value;
        var email = document.getElementById('email').value;
        var phone = document.getElementById('phone').value;
        var location = document.getElementById('location').value;

        this.currentUser.name = fullName;
        this.currentUser.email = email;
        this.currentUser.phone = phone;
        this.currentUser.location = location;

        this.saveData();
        this.updateUI();

        Swal.fire('Success!', 'Profile updated successfully', 'success');
    }

    formatCardNumber(input) {
        let value = input.value.replace(/\D/g, '');
        value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
        input.value = value;
    }

    formatExpiryDate(input) {
        let value = input.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        input.value = value;
    }

    formatCVV(input) {
        input.value = input.value.replace(/\D/g, '').substring(0, 3);
    }

    openPaymentModal(amount) {
        document.getElementById('paymentAmount').textContent = `$${amount.toFixed(2)}`;
        document.getElementById('paymentModal').style.display = 'block';
    }

    closePaymentModal() {
        document.getElementById('paymentModal').style.display = 'none';
    }

    processPayment() {
        var cardNumber = document.getElementById('cardNumber').value;
        var expiryDate = document.getElementById('expiryDate').value;
        var cvv = document.getElementById('cvv').value;
        var cardholderName = document.getElementById('cardholderName').value;

        if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
            Swal.fire('Error', 'Please fill in all payment fields', 'error');
            return;
        }

        Swal.fire({
            title: 'Processing Payment...',
            text: 'Please wait while we process your payment',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        setTimeout(() => {
            Swal.fire('Success!', 'Payment processed successfully!', 'success');
            this.closePaymentModal();
        }, 2000);
    }
}

// Make app global
var app = new LiveInventoryApp();

// Global functions for HTML onclick handlers
function showLoginModal() {
    app.showLoginModal();
}

function closeLoginModal() {
    app.closeLoginModal();
}

function showSignupModal() {
    app.showSignupModal();
}

function closeSignupModal() {
    app.closeSignupModal();
}

function showDemo() {
    app.showDemo();
}

function openTradeModal(type) {
    app.openTradeModal(type);
}

function closeTradeModal() {
    app.closeTradeModal();
}

function confirmTrade() {
    app.confirmTrade();
}

function searchStock() {
    app.searchStock();
}

function showPortfolio() {
    app.showPortfolio();
}

function saveProfile() {
    app.saveProfile();
}

function closePaymentModal() {
    app.closePaymentModal();
}

function processPayment() {
    app.processPayment();
} 