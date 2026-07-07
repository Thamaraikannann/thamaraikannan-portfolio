document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150; // trigger point

            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // 2. 3D Tilt Effect on Brand Visual and Floating Icons
    const brandVisual = document.querySelector('.brand-image-wrapper');
    const floatingIcons = document.querySelectorAll('.floating-icon');

    if (brandVisual) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

            // Tilt the main image wrapper
            brandVisual.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            
            // Move floating icons with varying speeds for parallax
            floatingIcons.forEach((icon, index) => {
                const speed = 1 + (index * 0.2);
                icon.style.transform = `translate(${xAxis * speed}px, ${yAxis * speed}px)`;
            });
        });

        // Reset on mouse leave window
        document.addEventListener('mouseleave', () => {
            brandVisual.style.transform = `rotateY(0deg) rotateX(0deg)`;
            floatingIcons.forEach(icon => {
                icon.style.transform = `translate(0px, 0px)`;
            });
        });
    }

    // 3. Smooth Scrolling for Navigation Links (Though handled by CSS, JS ensures proper offset)
    const navLinks = document.querySelectorAll('.nav-links a, .hero-actions a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only apply to internal links
            if(this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const navHeight = document.querySelector('.glass-nav').offsetHeight;
                    const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 4. Form Submission Mock
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            btn.style.opacity = '0.7';
            
            setTimeout(() => {
                btn.innerHTML = 'Message Sent! <i class="fa-solid fa-check"></i>';
                btn.style.background = '#00f0ff';
                btn.style.color = '#050505';
                btn.style.opacity = '1';
                form.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 3000);
            }, 1500);
        });
    }
    // 5. Animated Counter for Stats
    const stats = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    const animateStats = () => {
        if(hasCounted) return;
        const triggerBottom = window.innerHeight / 5 * 4;
        
        let shouldAnimate = false;
        stats.forEach(stat => {
            if (stat.getBoundingClientRect().top < triggerBottom) {
                shouldAnimate = true;
            }
        });

        if (shouldAnimate) {
            hasCounted = true;
            stats.forEach(s => {
                const target = +s.getAttribute('data-target');
                const suffix = s.getAttribute('data-suffix') || '';
                let count = 0;
                const inc = Math.max(1, Math.ceil(target / 40));
                
                const updateCount = () => {
                    if(count < target) {
                        count += inc;
                        if(count > target) count = target;
                        s.innerText = count + suffix;
                        setTimeout(updateCount, 40);
                    } else {
                        s.innerText = target + suffix;
                    }
                };
                updateCount();
            });
        }
    };
    window.addEventListener('scroll', animateStats);
});

// Preloader Logic
window.addEventListener("load", () => {
    setTimeout(() => {
        const preloader = document.getElementById("preloader");
        if(preloader) {
            preloader.classList.add("fade-out");
        }
    }, 1500); // 1.5s minimum load time for effect
});


// Download Resume Animation Logic
document.addEventListener("DOMContentLoaded", () => {
    const resumeBtns = document.querySelectorAll(".download-resume-btn");
    
    resumeBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            // Prevent multiple clicks during animation
            if (this.classList.contains("downloading")) return;
            
            const originalTextHTML = this.querySelector("span").innerHTML;
            const icon = this.querySelector("i");
            const originalIconClass = icon.className;
            const span = this.querySelector("span");
            
            // Start Animation
            this.classList.add("downloading");
            span.innerHTML = "Downloading...";
            icon.className = "fa-solid fa-spinner fa-spin";
            
            // Simulating download time, then show success
            setTimeout(() => {
                span.innerHTML = "Downloaded!";
                icon.className = "fa-solid fa-check";
                icon.style.color = "#00ff88"; // Success color
                
                // Reset after 3 seconds
                setTimeout(() => {
                    span.innerHTML = originalTextHTML;
                    icon.className = originalIconClass;
                    icon.style.color = "";
                    this.classList.remove("downloading");
                }, 3000);
                
            }, 1500); // 1.5s simulated download/preparation time
        });
    });
});

