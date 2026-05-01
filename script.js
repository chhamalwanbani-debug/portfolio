document.addEventListener('DOMContentLoaded', () => {
    // 0. Neural Network Background Animation
    const canvas = document.getElementById('neural-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 60;
        const CONNECTION_DIST = 150;
        let mouse = { x: -1000, y: -1000 };

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        document.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.r = Math.random() * 2 + 1;
                this.hue = Math.random() > 0.5 ? 186 : 262;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
                const dx = mouse.x - this.x, dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 200) {
                    this.x -= dx * 0.005;
                    this.y -= dy * 0.005;
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${this.hue}, 80%, 65%, 0.6)`;
                ctx.fill();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < CONNECTION_DIST) {
                        const alpha = (1 - dist / CONNECTION_DIST) * 0.15;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }
        animate();
    }

    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Add a little offset to trigger active state slightly earlier
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
        
        // Handle Home section edge case
        if (scrollY < 300) {
            navItems.forEach(item => item.classList.remove('active'));
        }
    });

    // 4. Contact Form Submission (Mock)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            // Show sending state
            btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
            btn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                btn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
                btn.style.backgroundColor = '#10B981'; // Success green
                btn.style.boxShadow = '0 4px 14px 0 rgba(16, 185, 129, 0.39)';
                contactForm.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.boxShadow = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 5. Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once animated to keep it visible
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Add .reveal class to elements we want to animate, then observe them
    const animatedElements = document.querySelectorAll('.section-title, .about-text p, .about-card, .ai-card, .project-card, .cert-card, .service-card, .info-item, .contact-form, .timeline-item');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('reveal');
        // Add staggered delays for grid items and paragraphs
        if (el.classList.contains('ai-card') || el.classList.contains('service-card') || el.classList.contains('project-card') || el.closest('.about-text')) {
            const delayClass = 'reveal-delay-' + ((index % 3) + 1);
            el.classList.add(delayClass);
        }
        observer.observe(el);
    });

    // 6. Typing Animation
    const typedTextSpan = document.getElementById('typed-text');
    if (typedTextSpan) {
        const textToType = typedTextSpan.textContent;
        typedTextSpan.textContent = '';
        
        let charIndex = 0;
        const typingDelay = 50; // ms per character
        const startDelay = 800; // start after page load animation

        function type() {
            if (charIndex < textToType.length) {
                typedTextSpan.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            }
        }

        setTimeout(type, startDelay);
    }

    // 7. Dark/Light Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });

    // 8. Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                
                // Add a small delay for smooth transition out
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || categories.includes(filterValue)) {
                        card.style.display = 'flex';
                        // Trigger reflow
                        void card.offsetWidth;
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    } else {
                        card.style.display = 'none';
                    }
                }, 300); // Wait for fade out
            });
        });
    });

    // 9. Case Study Modals
    const modalOverlay = document.getElementById('case-study-modal');
    const modalContent = document.getElementById('modal-content');
    const modalClose = document.querySelector('.modal-close');
    const caseStudyBtns = document.querySelectorAll('.case-study-btn');

    const caseStudies = {
        'tourist': `
            <h3>Smart Tourist Management System</h3>
            <div class="tech-stack mb-4">
                <span>HTML</span><span>CSS</span><span>JavaScript</span>
            </div>
            <p>This project focused on creating an intuitive, responsive frontend interface for a travel booking platform. The goal was to minimize user friction during the destination selection and date management process.</p>
            
            <div class="case-study-section">
                <h4><i class="fas fa-bullseye mr-2" style="color: var(--accent);"></i> The Problem</h4>
                <p>Travel booking interfaces are often cluttered and overwhelming, leading to high bounce rates during the destination and date selection phases on mobile devices.</p>
            </div>
            
            <div class="case-study-section">
                <h4><i class="fas fa-layer-group mr-2" style="color: var(--accent);"></i> The Approach</h4>
                <p>Implemented a clean, glassmorphic UI using vanilla HTML/CSS and JavaScript. Avoided heavy external libraries to ensure lightning-fast load times.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-mobile-alt mr-2" style="color: var(--accent);"></i> Core Features</h4>
                <p>Built custom vanilla JavaScript logic to handle state management for complex multi-step booking forms, utilizing CSS grid/flexbox for a fully responsive, adaptive layout.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-chart-bar mr-2" style="color: var(--accent);"></i> Results & Performance</h4>
                <p>The streamlined interface significantly improved user flow and frontend performance.</p>
                <div class="metrics-container" style="margin-top: 1.5rem;">
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Lighthouse</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 98%; height: 100%; background: var(--accent); color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">98%</div>
                        </div>
                    </div>
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Mobile UX</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 95%; height: 100%; background: #10B981; color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">95%</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem;">
                <a href="#" class="btn btn-secondary"><i class="fab fa-github mr-2" style="margin-right: 0.5rem;"></i> View Repository</a>
            </div>
        `,
        'portal': `
            <h3>AI-Powered Placement Portal</h3>
            <div class="tech-stack mb-4">
                <span>Python</span><span>TensorFlow</span><span>Scikit-Learn</span><span>React.js</span>
            </div>
            <p>An intelligent platform designed to optimize the recruitment pipeline by predicting candidate-to-job fit. By leveraging machine learning, the system automates resume parsing and candidate ranking.</p>
            
            <div class="case-study-section">
                <h4><i class="fas fa-bullseye mr-2" style="color: var(--accent);"></i> The Problem</h4>
                <p>Recruiters spend excessive time manually screening hundreds of resumes, leading to bias and inefficiency in identifying top candidates for specific technical roles.</p>
            </div>
            
            <div class="case-study-section">
                <h4><i class="fas fa-database mr-2" style="color: var(--accent);"></i> The Dataset</h4>
                <p>Trained on a synthetic dataset of 10,000+ technical resumes and job descriptions. Features included parsed skills, experience years, education level, and historical hiring outcomes.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-network-wired mr-2" style="color: var(--accent);"></i> Model Architecture</h4>
                <p>Utilized a hybrid approach: <strong>TF-IDF</strong> with <strong>Cosine Similarity</strong> for initial text matching, followed by a <strong>Random Forest Classifier</strong> to predict the likelihood of candidate success based on structured features.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-chart-bar mr-2" style="color: var(--accent);"></i> Results & Performance</h4>
                <p>The model achieved significant accuracy, reducing screening time by approximately 60%.</p>
                <div class="metrics-container" style="margin-top: 1.5rem;">
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Accuracy</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 94%; height: 100%; background: var(--accent); color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">94%</div>
                        </div>
                    </div>
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Precision</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 91%; height: 100%; background: #10B981; color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">91%</div>
                        </div>
                    </div>
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Recall</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 89%; height: 100%; background: #8B5CF6; color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">89%</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem;">
                <a href="#" class="btn btn-secondary"><i class="fab fa-github mr-2" style="margin-right: 0.5rem;"></i> View Repository</a>
            </div>
        `,
        'compiler': `
            <h3>Static Analysis Compiler</h3>
            <div class="tech-stack mb-4">
                <span>C++</span><span>Python</span><span>AST</span>
            </div>
            <p>A specialized tool aimed at competitive programmers to catch subtle bugs and inefficiencies before runtime. It parses source code to generate an Abstract Syntax Tree (AST).</p>
            
            <div class="case-study-section">
                <h4><i class="fas fa-bullseye mr-2" style="color: var(--accent);"></i> The Problem</h4>
                <p>Competitive programming often results in subtle algorithmic inefficiencies (e.g., O(N^2) instead of O(N log N)) that are hard to spot visually until they cause a Time Limit Exceeded (TLE) error.</p>
            </div>
            
            <div class="case-study-section">
                <h4><i class="fas fa-code-branch mr-2" style="color: var(--accent);"></i> The Approach</h4>
                <p>Built a lightweight compiler front-end capable of parsing C++ and Python code into an Abstract Syntax Tree (AST) to analyze code structure mathematically.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-microchip mr-2" style="color: var(--accent);"></i> Core Mechanism</h4>
                <p>Engineered custom static analysis rules that traverse the AST, evaluating variable scope, loop nesting depth, and redundant computations without executing the code.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-chart-bar mr-2" style="color: var(--accent);"></i> Results & Performance</h4>
                <p>Successfully reduced debugging time by detecting structural flaws instantly.</p>
                <div class="metrics-container" style="margin-top: 1.5rem;">
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Accuracy</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 92%; height: 100%; background: var(--accent); color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">92%</div>
                        </div>
                    </div>
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Efficiency</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 88%; height: 100%; background: #10B981; color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">88%</div>
                        </div>
                    </div>
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Parsing</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 95%; height: 100%; background: #8B5CF6; color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">95%</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem;">
                <a href="#" class="btn btn-secondary"><i class="fab fa-github mr-2" style="margin-right: 0.5rem;"></i> View Repository</a>
            </div>
        `,
        'guard': `
            <h3>Guard OS</h3>
            <div class="tech-stack mb-4">
                <span>OS Concepts</span><span>Scheduling</span><span>Sandboxing</span>
            </div>
            <p>A low-level exploration of operating system principles. The project simulates a secure execution environment where processes are strictly monitored and resource access is controlled.</p>
            
            <div class="case-study-section">
                <h4><i class="fas fa-bullseye mr-2" style="color: var(--accent);"></i> The Problem</h4>
                <p>Poor process scheduling and unchecked resource requests often lead to system deadlocks and memory corruption caused by greedy or malicious processes.</p>
            </div>
            
            <div class="case-study-section">
                <h4><i class="fas fa-shield-alt mr-2" style="color: var(--accent);"></i> The Approach</h4>
                <p>Simulated a secure microkernel architecture implementing strict memory sandboxing to isolate process memory spaces effectively.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-project-diagram mr-2" style="color: var(--accent);"></i> Core Mechanism</h4>
                <p>Designed a custom scheduler utilizing priority queues and Bankers Algorithm (resource allocation graphs) to ensure deadlock-free execution under heavy concurrent load.</p>
            </div>

            <div class="case-study-section">
                <h4><i class="fas fa-chart-bar mr-2" style="color: var(--accent);"></i> Results & Performance</h4>
                <p>Achieved stable system execution with absolute prevention of process starvation and deadlocks.</p>
                <div class="metrics-container" style="margin-top: 1.5rem;">
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Uptime</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 99%; height: 100%; background: var(--accent); color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">99.9%</div>
                        </div>
                    </div>
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">Isolation</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 100%; height: 100%; background: #10B981; color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">100%</div>
                        </div>
                    </div>
                    <div class="metric-row" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                        <span class="metric-label" style="width: 80px; font-weight: 500; color: var(--text-main);">CPU Util</span>
                        <div class="metric-bar-bg" style="flex: 1; height: 24px; background: var(--border); border-radius: 12px; overflow: hidden;">
                            <div class="metric-bar-fill" style="width: 89%; height: 100%; background: #8B5CF6; color: #fff; font-size: 0.8rem; font-weight: bold; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.75rem; border-radius: 12px;">89%</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem;">
                <a href="#" class="btn btn-secondary"><i class="fab fa-github mr-2" style="margin-right: 0.5rem;"></i> View Repository</a>
            </div>
        `
    };

    caseStudyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project');
            if (caseStudies[projectId]) {
                modalContent.innerHTML = caseStudies[projectId];
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    // Close modal logic
    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // 10. Form Validation Enhancements
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (!input.value.trim()) {
                    input.style.borderColor = '#EF4444'; // Red
                } else {
                    input.style.borderColor = 'var(--border)';
                }
            });
            
            input.addEventListener('input', () => {
                input.style.borderColor = 'var(--accent)';
            });
        });
    }

});
