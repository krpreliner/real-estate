// --- Scroll Animation ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Start with animations paused for elements not in viewport
    const animatedElements = document.querySelectorAll('.animate-up, .hover-lift, .glass-card');
    animatedElements.forEach(el => {
        if(el.classList.contains('animate-up')) {
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        }
    });

    // --- Header Scroll Effect ---
    const header = document.querySelector('.glass-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 14, 23, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(10, 14, 23, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Toggle icon from bars to times
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Number Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // --- Smart Property Match™ AI Simulation ---
    const aiForm = document.getElementById('ai-form');
    const aiIdle = document.querySelector('.ai-idle');
    const aiLoading = document.querySelector('.ai-loading');
    const aiResult = document.querySelector('.ai-result');

    aiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // UI states
        aiIdle.classList.add('hidden');
        aiResult.classList.add('hidden');
        aiLoading.classList.remove('hidden');

        // Simulate AI thinking
        setTimeout(() => {
            aiLoading.classList.add('hidden');
            aiResult.classList.remove('hidden');
            
            // Get form values
            const budget = document.getElementById('ai-budget').selectedOptions[0].text;
            const loc = document.getElementById('ai-location').selectedOptions[0].text;
            const type = document.getElementById('ai-type').selectedOptions[0].text;

            // Generate HTML
            aiResult.innerHTML = `
                <div style="text-align: left;">
                    <h3 style="color: var(--color-primary); margin-bottom: 10px;"><i class="fas fa-check-circle"></i> Perfect Match Found!</h3>
                    <p style="margin-bottom: 15px; color: var(--color-text-muted);">Based on your preferences for a <strong>${type}</strong> in <strong>${loc}</strong> within <strong>${budget}</strong>.</p>
                    <div class="glass-card" style="padding: 15px; display: flex; gap: 15px; text-align: left;">
                        <img src="assets/property_1.png" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;" alt="Matched Property" onerror="this.src='https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=100&h=100'">
                        <div>
                            <h4 style="margin-bottom: 5px;">Exclusive AI Recommendation</h4>
                            <p style="font-size: 0.85rem; color: var(--color-primary); margin-bottom: 5px;">98% Match Score</p>
                            <a href="#" class="btn btn-sm btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem;">View Property</a>
                        </div>
                    </div>
                </div>
            `;
        }, 2500); // 2.5 seconds loading simulation
    });

    // --- Interactive Map ---
    const hotspots = document.querySelectorAll('.hotspot');
    const popup = document.getElementById('map-popup');
    const closePopupBtn = document.querySelector('.close-popup');
    
    // Popup Elements
    const pTitle = document.getElementById('mp-title');
    const pPrice = document.getElementById('mp-price');
    const pScore = document.getElementById('mp-score');
    const pFacilities = document.getElementById('mp-facilities');

    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', (e) => {
            // Update popup content
            pTitle.innerText = hotspot.getAttribute('data-location');
            pPrice.innerText = hotspot.getAttribute('data-price');
            pScore.innerText = hotspot.getAttribute('data-score');
            pFacilities.innerText = hotspot.getAttribute('data-facilities');
            
            // Show popup
            popup.classList.remove('hidden');
        });
    });

    closePopupBtn.addEventListener('click', () => {
        popup.classList.add('hidden');
    });

    // --- Investment Calculator ---
    const calcPrice = document.getElementById('calc-price');
    const calcDp = document.getElementById('calc-dp');
    const calcYears = document.getElementById('calc-years');
    
    const valPrice = document.getElementById('price-val');
    const valDp = document.getElementById('dp-val');
    const valYears = document.getElementById('years-val');
    
    const resEmi = document.getElementById('result-emi');
    const resRoi = document.getElementById('result-roi');

    const formatCurrency = (num) => {
        if (num >= 10000000) return `₹${(num/10000000).toFixed(2)} Cr`;
        if (num >= 100000) return `₹${(num/100000).toFixed(2)} L`;
        return `₹${num.toLocaleString('en-IN')}`;
    };

    const calculate = () => {
        const price = parseFloat(calcPrice.value);
        const dpPercent = parseFloat(calcDp.value);
        const years = parseFloat(calcYears.value);

        // Update Labels
        valPrice.innerText = formatCurrency(price);
        const dpAmount = price * (dpPercent / 100);
        valDp.innerText = `${dpPercent}% (${formatCurrency(dpAmount)})`;
        valYears.innerText = `${years} Years`;

        // Calculate EMI (Assuming 8.5% interest rate)
        const principal = price - dpAmount;
        const ratePerMonth = 8.5 / 12 / 100;
        const totalMonths = years * 12;
        
        let emi = 0;
        if (principal > 0) {
            emi = principal * ratePerMonth * Math.pow(1 + ratePerMonth, totalMonths) / (Math.pow(1 + ratePerMonth, totalMonths) - 1);
        }

        resEmi.innerText = `₹${Math.round(emi).toLocaleString('en-IN')}`;
        
        // Fake ROI calculation based on property value (just for demo)
        const baseRoi = 30; // 30% base for 5 years
        const bonus = (price / 10000000) * 2; // +2% for every crore
        resRoi.innerText = `${Math.min(Math.round(baseRoi + bonus), 65)}%`;
    };

    // Add listeners
    calcPrice.addEventListener('input', calculate);
    calcDp.addEventListener('input', calculate);
    calcYears.addEventListener('input', calculate);

    // Initial calculation
    calculate();

    // --- Testimonial Slider ---
    // In a real app this would be more complex or use a library like Swiper
    // Keeping it simple for demo
    const slides = document.querySelectorAll('.testimonial-slide');
    // Currently we only have 1 slide in HTML, we can add more dynamically or just let it be.
});
