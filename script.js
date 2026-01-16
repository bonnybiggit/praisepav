// script.js
document.addEventListener('DOMContentLoaded', function() {
    // ====== MOBILE MENU TOGGLE ======
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        this.classList.toggle('active');
        
        // Animate hamburger to X
        const hamburger = this.querySelector('.hamburger');
        if (this.classList.contains('active')) {
            hamburger.style.transform = 'rotate(45deg)';
            hamburger.style.background = '#e74c3c';
            hamburger.before.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            hamburger.after.style.transform = 'rotate(-45deg) translate(-5px, -6px)';
        } else {
            hamburger.style.transform = 'rotate(0)';
            hamburger.style.background = '#2980b9';
        }
    });
    
    // ====== NAVIGATION ACTIVE LINK ======
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Update active class
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    });
    
    // ====== LOAD SERVICES DYNAMICALLY ======
    const servicesData = [
        {
            title: 'Sunday Worship',
            icon: 'fas fa-church',
            time: '8:00 AM & 10:30 AM',
            description: 'Join us for powerful worship, prayer, and biblical teaching that transforms lives.',
            location: 'Main Sanctuary'
        },
        {
            title: 'Digging Deep',
            icon: 'fas fa-book-bible',
            time: 'Tuesday 6:30 PM',
            description: 'Deep dive into God\'s Word with interactive study and group discussions.',
            location: 'Fellowship Hall'
        },
        {
            title: 'Prayer Meeting',
            icon: 'fas fa-pray',
            time: 'Friday 7:00 PM',
            description: 'Corporate prayer and intercession for our church, community, and nations.',
            location: 'Prayer Chapel'
        },
        {
            title: 'Youth Service',
            icon: 'fas fa-users',
            time: 'Sunday 8:00 AM',
            description: 'Dynamic worship and relevant teaching for teenagers and young adults.',
            location: 'Church auditorium'
        },
        // {
        //     title: 'Children\'s Church',
        //     icon: 'fas fa-child',
        //     time: 'Sunday 10:30 AM',
        //     description: 'Fun, age-appropriate Bible teaching and activities for children.',
        //     location: 'Children\'s Wing'
        // },
        // {
        //     title: 'Men\'s Fellowship',
        //     icon: 'fas fa-person',
        //     time: '1st Saturday 9:00 AM',
        //     description: 'Building godly men through fellowship, accountability, and study.',
        //     location: 'Conference Room'
        // }
    ];
    
    const servicesContainer = document.getElementById('servicesContainer');
    
    if (servicesContainer) {
        servicesData.forEach(service => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'service-card';
            serviceCard.innerHTML = `
                <div class="service-header">
                    <i class="${service.icon}"></i>
                    <h3>${service.title}</h3>
                </div>
                <div class="service-body">
                    <div class="service-time">
                        <i class="fas fa-clock"></i>
                        <span>${service.time}</span>
                    </div>
                    <div class="service-time">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${service.location}</span>
                    </div>
                    <p>${service.description}</p>
                </div>
            `;
            servicesContainer.appendChild(serviceCard);
        });
    }
    
    // ====== LOAD EVENTS DYNAMICALLY ======
    const eventsData = [
        {
            id: 1,
            title: 'Effective planning towards achieving your goals',
            date: { day: '18', month: 'JANUARY' },
            time: '8:00 AM - 11:45 AM',
            location: 'Church Auditorium',
            description: 'Special conference focusing on spiritual growth and leadership skills.',
            category: 'special'
        },
        // {
        //     id: 2,
        //     title: 'Community Outreach',
        //     date: { day: '22', month: 'JUN' },
        //     time: '10:00 AM - 2:00 PM',
        //     location: 'Church Grounds',
        //     description: 'Food distribution and health screening for our local community.',
        //     category: 'community'
        // },
        // {
        //     id: 3,
        //     title: 'Thanksgiving Service',
        //     date: { day: '30', month: 'JUN' },
        //     time: '9:00 AM - 12:00 PM',
        //     location: 'Main Sanctuary',
        //     description: 'Annual thanksgiving service with testimonies and praise reports.',
        //     category: 'special'
        // },
        // {
        //     id: 4,
        //     title: 'Women\'s Breakfast',
        //     date: { day: '08', month: 'JUL' },
        //     time: '9:00 AM - 12:00 PM',
        //     location: 'Fellowship Hall',
        //     description: 'Monthly fellowship and Bible study for women of all ages.',
        //     category: 'weekly'
        // },
        // {
        //     id: 5,
        //     title: 'Marriage Enrichment',
        //     date: { day: '14', month: 'JUL' },
        //     time: '6:00 PM - 8:00 PM',
        //     location: 'Conference Room',
        //     description: 'Workshop for couples to strengthen their marriage relationships.',
        //     category: 'special'
        // },
        // {
        //     id: 6,
        //     title: 'Vacation Bible School',
        //     date: { day: '24', month: 'JUL' },
        //     time: '9:00 AM - 12:00 PM',
        //     location: 'Children\'s Wing',
        //     description: 'One-week Bible school for children ages 5-12.',
        //     category: 'community'
        // }
    ];
    
    const eventsContainer = document.getElementById('eventsContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    function displayEvents(filter = 'all') {
        if (!eventsContainer) return;
        
        eventsContainer.innerHTML = '';
        
        const filteredEvents = filter === 'all' 
            ? eventsData 
            : eventsData.filter(event => event.category === filter);
        
        filteredEvents.forEach(event => {
            const eventCard = document.createElement('div');
            eventCard.className = 'event-card';
            eventCard.setAttribute('data-category', event.category);
            eventCard.innerHTML = `
                <div class="event-date">
                    <span class="day">${event.date.day}</span>
                    <span class="month">${event.date.month}</span>
                </div>
                <div class="event-content">
                    <h3>${event.title}</h3>
                    <div class="event-meta">
                        <span><i class="fas fa-clock"></i> ${event.time}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                    </div>
                    <p>${event.description}</p>
                    <button class="btn btn-primary" onclick="registerEvent(${event.id})">
                        Register
                    </button>
                </div>
            `;
            eventsContainer.appendChild(eventCard);
        });
    }
    
    // Initial display
    displayEvents();
    
    // Event filtering
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter events
            const filter = this.getAttribute('data-filter');
            displayEvents(filter);
        });
    });
    
    // ====== CONTACT FORM VALIDATION ======
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form elements
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            const formMessage = document.getElementById('formMessage');
            
            // Reset errors
            document.querySelectorAll('.error-message').forEach(el => {
                el.style.display = 'none';
                el.textContent = '';
            });
            
            let isValid = true;
            
            // Validate name
            if (!name.value.trim()) {
                document.getElementById('nameError').textContent = 'Name is required';
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                document.getElementById('emailError').textContent = 'Email is required';
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email';
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                document.getElementById('messageError').textContent = 'Message is required';
                document.getElementById('messageError').style.display = 'block';
                isValid = false;
            }
            
            if (isValid) {
                // Simulate form submission
                formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
                formMessage.className = 'form-message success';
                formMessage.style.display = 'block';
                
                // Reset form
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
                
                // In a real application, you would send the data to a server here
                console.log('Form submitted:', {
                    name: name.value,
                    email: email.value,
                    subject: subject.value,
                    message: message.value
                });
            }
        });
    }
    
    // ====== NEWSLETTER FORM ======
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {
                // Simulate subscription
                alert(`Thank you for subscribing with ${email}! You'll receive our weekly newsletter.`);
                emailInput.value = '';
                
                // In a real application, you would send this to a server
                console.log('Newsletter subscription:', email);
            }
        });
    }
    
    // ====== SET CURRENT YEAR IN FOOTER ======
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    
    // ====== SMOOTH SCROLLING ======
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ====== SCROLL TO TOP BUTTON ======
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    document.body.appendChild(scrollToTopBtn);
    
    // Style the button
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
    `;
    
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.background = '#1c5a80';
        this.style.transform = 'scale(1.1)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.background = 'var(--primary-color)';
        this.style.transform = 'scale(1)';
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
});

// ====== GLOBAL FUNCTIONS ======
function registerEvent(eventId) {
    alert(`Thank you for registering for event #${eventId}! We'll send you confirmation details.`);
    // In a real app, this would connect to a registration system
}

function playAudio(sermonId) {
    alert(`Playing audio for sermon: ${sermonId}`);
    // In a real app, this would trigger an audio player
}

function playVideo(sermonId) {
    alert(`Playing video for sermon: ${sermonId}`);
    // In a real app, this would trigger a video player
}

function downloadSermon(sermonId) {
    alert(`Downloading sermon: ${sermonId}`);
    // In a real app, this would initiate a download
}

function openMap() {
    // Replace with your actual church address
    const address = encodeURIComponent(' 80 Oyemekun St, Ifako-Ijaiye, Lagos 101232, Lagos');
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
}