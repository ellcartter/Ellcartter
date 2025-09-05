console.log("SCRIPT LOADED!");

// ===== RESPONSIVE DESIGN SYSTEM =====
// Performance optimization
const isLowEndDevice = () => {
    const memory = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    return memory < 4 || cores < 4;
};

// Disable heavy animations on low-end devices
if (isLowEndDevice()) {
    document.documentElement.style.setProperty('--animation-duration', '0.1s');
    document.documentElement.style.setProperty('--particle-count', '3');
}

// ===== MOBILE NAVIGATION SYSTEM =====
function initializeMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (!navToggle || !navMenu) {
        console.log('Mobile navigation elements not found');
        return;
    }
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        const isOpen = navMenu.classList.contains('active');
        
        if (isOpen) {
            // Close menu
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            body.style.overflow = 'auto';
            
            // Update ARIA attributes
            navToggle.setAttribute('aria-expanded', 'false');
        } else {
            // Open menu
            navMenu.classList.add('active');
            navToggle.classList.add('active');
            body.style.overflow = 'hidden';
            
            // Update ARIA attributes
            navToggle.setAttribute('aria-expanded', 'true');
        }
    });
    
    // Close menu when clicking on menu items
    const menuItems = navMenu.querySelectorAll('a');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            body.style.overflow = 'auto';
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            body.style.overflow = 'auto';
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Handle escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            body.style.overflow = 'auto';
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 768) {
                // Close mobile menu on larger screens
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                body.style.overflow = 'auto';
                navToggle.setAttribute('aria-expanded', 'false');
            }
        }, 250);
    });
}

// ===== RESPONSIVE UTILITIES =====
function initializeResponsiveFeatures() {
    // Add responsive classes based on screen size
    function updateResponsiveClasses() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        // Remove existing responsive classes
        document.body.classList.remove('screen-xs', 'screen-sm', 'screen-md', 'screen-lg', 'screen-xl', 'screen-2xl');
        document.body.classList.remove('orientation-portrait', 'orientation-landscape');
        
        // Add screen size classes
        if (width < 480) {
            document.body.classList.add('screen-xs');
        } else if (width < 768) {
            document.body.classList.add('screen-sm');
        } else if (width < 1024) {
            document.body.classList.add('screen-md');
        } else if (width < 1400) {
            document.body.classList.add('screen-lg');
        } else if (width < 1920) {
            document.body.classList.add('screen-xl');
        } else {
            document.body.classList.add('screen-2xl');
        }
        
        // Add orientation classes
        if (height > width) {
            document.body.classList.add('orientation-portrait');
        } else {
            document.body.classList.add('orientation-landscape');
        }
    }
    
    // Update on load and resize
    updateResponsiveClasses();
    window.addEventListener('resize', updateResponsiveClasses);
    window.addEventListener('orientationchange', updateResponsiveClasses);
}

// ===== TOUCH DEVICE OPTIMIZATIONS =====
function initializeTouchOptimizations() {
    // Detect touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
        document.body.classList.add('touch-device');
        
        // Add touch-specific event listeners
        document.addEventListener('touchstart', function() {}, { passive: true });
        
        // Optimize scrolling for touch devices
        const scrollableElements = document.querySelectorAll('.modal-content, .product-grid, .collection-grid');
        scrollableElements.forEach(element => {
            element.style.webkitOverflowScrolling = 'touch';
            element.style.scrollBehavior = 'smooth';
        });
    }
}

// ===== RESPONSIVE IMAGE LOADING =====
function initializeResponsiveImages() {
    // Lazy load images for better performance
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// ===== RESPONSIVE VIDEO OPTIMIZATION =====
function initializeResponsiveVideos() {
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        // Pause videos when not visible for performance
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (video.paused) video.play();
                } else {
                    if (!video.paused) video.pause();
                }
            });
        }, { threshold: 0.1 });
        
        videoObserver.observe(video);
        
        // Optimize video loading
        video.preload = 'metadata';
        video.muted = true;
        video.playsInline = true;
    });
}

// ===== RESPONSIVE FORM HANDLING =====
function initializeResponsiveForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Add responsive form validation
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Add focus states for mobile
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
            
            // Handle mobile input types
            if (input.type === 'date' || input.type === 'time') {
                input.addEventListener('change', function() {
                    // Ensure proper mobile date/time picker behavior
                    if (this.value) {
                        this.classList.add('has-value');
                    } else {
                        this.classList.remove('has-value');
                    }
                });
            }
        });
    });
}



// Loading Screen Management - Only shows on first visit
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');
    
    if (!loadingScreen) {
        console.log('Loading screen not found');
        return;
    }
    
    // Check if this is the first visit
    const hasVisited = sessionStorage.getItem('ellcartter_visited');
    
    if (hasVisited) {
        // Hide loading screen immediately if user has visited before
        loadingScreen.style.display = 'none';
        console.log('Returning visitor - loading screen hidden');
        return;
    }
    
    // Mark as visited
    sessionStorage.setItem('ellcartter_visited', 'true');
    console.log('First time visitor - showing loading screen');
    
    // Disable scrolling during loading
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.classList.add('loading');
    document.documentElement.classList.add('loading');
    
    // Simulate loading progress
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            
            // Wait 2 more seconds then fade out
            setTimeout(() => {
                if (loadingScreen) {
                    loadingScreen.classList.add('hidden');
                    
                    // Enable scrolling after loading screen is hidden
                    document.body.style.overflow = 'auto';
                    document.documentElement.style.overflow = 'auto';
                    document.body.classList.remove('loading');
                    document.documentElement.classList.remove('loading');
                    
                    // Remove from DOM after transition
                    setTimeout(() => {
                        if (loadingScreen && loadingScreen.parentNode) {
                            loadingScreen.parentNode.removeChild(loadingScreen);
                        }
                    }, 1500);
                }
            }, 2500);
        }
    }, 100);
}

// Initialize loading screen when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLoadingScreen);
} else {
    initializeLoadingScreen();
}

// Initialize all responsive features when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initializeMobileNavigation();
        initializeResponsiveFeatures();
        initializeTouchOptimizations();
        initializeResponsiveImages();
        initializeResponsiveVideos();
        initializeResponsiveForms();
    });
} else {
    // DOM already loaded, initialize immediately
    initializeMobileNavigation();
    initializeResponsiveFeatures();
    initializeTouchOptimizations();
    initializeResponsiveImages();
    initializeResponsiveVideos();
    initializeResponsiveForms();
}

// Interactive logo movement for loading screen - OPTIMIZED
function initializeInteractiveLogo() {
    const logo = document.querySelector('.loading-logo');
    const particles = document.querySelectorAll('.particle');
    
    if (logo) {
        let ticking = false;
        document.addEventListener('mousemove', function(e) {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const mouseX = e.clientX / window.innerWidth;
                    const mouseY = e.clientY / window.innerHeight;
                    
                    // Reduced movement for better performance
                    const moveX = (mouseX - 0.5) * 8;
                    const moveY = (mouseY - 0.5) * 8;
                    
                    logo.style.transform = `translate(${moveX}px, ${moveY}px) scale(1)`;
                    
                            // Only animate first 3 particles for performance
        const maxParticles = isLowEndDevice() ? 2 : 3;
        particles.forEach((particle, index) => {
            if (index < maxParticles) {
                const delay = index * 0.1;
                const particleMoveX = (mouseX - 0.5) * 15 * (1 + delay);
                const particleMoveY = (mouseY - 0.5) * 15 * (1 + delay);
                particle.style.transform = `translate(${particleMoveX}px, ${particleMoveY}px)`;
            }
        });
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Simplified click effect
        logo.addEventListener('click', function() {
            logo.style.transform = 'scale(0.95)';
            setTimeout(() => logo.style.transform = 'scale(1)', 150);
        });
    }
}

// Initialize interactive logo when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeInteractiveLogo);
} else {
    initializeInteractiveLogo();
}

// Function to manually reset loading screen for testing
function resetLoadingScreen() {
    sessionStorage.removeItem('ellcartter_visited');
    location.reload();
}

// Function to manually hide loading screen for testing
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = 'auto';
        document.documentElement.style.overflow = 'auto';
        document.body.classList.remove('loading');
        document.documentElement.classList.remove('loading');
        
        setTimeout(() => {
            if (loadingScreen && loadingScreen.parentNode) {
                loadingScreen.parentNode.removeChild(loadingScreen);
            }
        }, 1500);
    }
}

// Product data
const productData = {
    "mens-regal": {
        name: "Regal Nocturne",
        description: "Command attention with the Regal Nocturne — a masterfully tailored statement piece that fuses aristocratic opulence with modern elegance. Crafted from rich midnight blue velvet, this luxurious jacket features elaborate gold embroidery in an ornate baroque motif, delivering timeless sophistication with a bold twist.",
        details: [
            "Fabric: Premium midnight blue velvet base",
            "Embroidery: Gold metallic thread in an intricate swirling baroque pattern throughout the jacket",
            "Lapels: Wide shawl lapels in deep navy velvet for refined contrast",
            "Closure: Single-button front with a gold-accented, fabric-covered button",
            "Pockets: Two front flap pockets and one chest welt pocket, all accented with embroidered detailing",
            "Lining: Fully lined in smooth satin for comfort and ease of wear",
            "Fit: Tailored slim fit for a sharp silhouette"
        ],
        sizes: {
            "2": { label: "2 (S)", chest: "38\"", waist: "30\"", shoulders: "16\"" },
            "4": { label: "4 (M)", chest: "40\"", waist: "32\"", shoulders: "17\"" },
            "6": { label: "6 (L)", chest: "42\"", waist: "34\"", shoulders: "18\"" },
            "8": { label: "8 (XL)", chest: "44\"", waist: "36\"", shoulders: "19\"" },
            "10": { label: "10 (XXL)", chest: "46\"", waist: "38\"", shoulders: "20\"" },
            "12": { label: "12 (XXXL)", chest: "48\"", waist: "40\"", shoulders: "21\"" }
        },
        images: [
            "Regal Nocturne Embroidered Velvet Dinner Jacket 1.jpg",
            "Regal Nocturne Embroidered Velvet Dinner Jacket 2.jpg",
            "Regal Nocturne Embroidered Velvet Dinner Jacket 3.jpg",
            "Regal Nocturne Embroidered Velvet Dinner Jacket 4.jpg"
        ]
    },
    "mens-regent": {
        name: "Regent Nocturne",
        description: "The Regent Nocturne is a distinguished three-piece suit, impeccably tailored for the modern gentleman who values quiet power and refined presence. Rendered in a slate blue hue with an understated windowpane check, it reflects a harmonious balance between classic British tailoring and contemporary silhouette. Whether commanding attention in the boardroom or gracing a formal gathering, this suit speaks with timeless authority and effortless grace.",
        details: [
            "Fabric: Fine Italian wool, soft to the touch yet structured for form",
            "Pattern: Discreet windowpane grid for visual depth without noise",
            "Color: Deep slate blue with warm, faint check lines",
            "Lining: Silk-blend interior in tonal navy, enhancing comfort and breathability",
            "Fit: Sculpted slim fit — sharp, tailored, yet unrestricted",
            "Construction: Half-canvas structure for a natural drape and refined longevity",
            "Lapel: Classic notch with subtle hand-finished pick stitching",
            "Buttons: Matte horn-inspired buttons for a grounded, earthy elegance",
            "Jacket: Single-breasted, dual-button front with double vents",
            "Waistcoat: Five-button silhouette with a sculpted waist and pointed hem",
            "Trousers: Mid-rise, tapered leg with cuffed hem — poised for both formality and ease",
            "Pockets: Flap pockets, interior welt pockets, and a ticket pocket for detail connoisseurs",
            "Sleeves: Four functional kissing buttons with tonal stitching"
        ],
        sizes: {
            "2": { label: "2 (S)", chest: "38\"", waist: "30\"", shoulders: "16\"" },
            "4": { label: "4 (M)", chest: "40\"", waist: "32\"", shoulders: "17\"" },
            "6": { label: "6 (L)", chest: "42\"", waist: "34\"", shoulders: "18\"" },
            "8": { label: "8 (XL)", chest: "44\"", waist: "36\"", shoulders: "19\"" },
            "10": { label: "10 (XXL)", chest: "46\"", waist: "38\"", shoulders: "20\"" },
            "12": { label: "12 (XXXL)", chest: "48\"", waist: "40\"", shoulders: "21\"" }
        },
        images: [
            "Regent Nocturne 1.jpg",
            "Regent Nocturne 2.jpg",
            "Regent Nocturne 3.jpg",
            "Regent Nocturne 4.jpg",
            "Regent Nocturne 5.jpg"
        ]
    },
    "mens-shadowline": {
        name: "Shadowline",
        description: "Sleek, structured, and undeniably refined — the Shadowline three-piece suit is designed for the modern man who values clean cuts and confident simplicity. Tailored in a smooth suiting fabric with a subtle sheen, this ensemble offers a polished look without the weight of wool, making it perfect for all-season versatility. The deep navy tone adds gravitas, while the slim-fit blazer, five-button waistcoat, and streamlined trousers combine to deliver a silhouette that's sharp and timeless. Whether it's for a formal event, business meeting, or upscale evening affair, the Shadowline ensures you arrive with distinction.",
        details: [
            "Fabric: Premium poly-viscose suiting blend",
            "Texture: Smooth finish with a slight sheen",
            "Color: Deep navy",
            "Lining: Soft inner lining for comfort and structure",
            "Fit: Slim/Tailored",
            "Blazer: Two-button closure, notch lapel, flap pockets, back vents",
            "Waistcoat: Five-button, pointed hem, form-fitting",
            "Trousers: Flat-front, mid-rise, tapered leg"
        ],
        sizes: {
            "2": { label: "2 (S)", chest: "38\"", waist: "30\"", shoulders: "16\"" },
            "4": { label: "4 (M)", chest: "40\"", waist: "32\"", shoulders: "17\"" },
            "6": { label: "6 (L)", chest: "42\"", waist: "34\"", shoulders: "18\"" },
            "8": { label: "8 (XL)", chest: "44\"", waist: "36\"", shoulders: "19\"" },
            "10": { label: "10 (XXL)", chest: "46\"", waist: "38\"", shoulders: "20\"" },
            "12": { label: "12 (XXXL)", chest: "48\"", waist: "40\"", shoulders: "21\"" }
        },
        images: [
            "shadowline 1.jpg",
            "shadowline 2.jpg",
            "shadowline 3.jpg",
            "shadowline 4.jpg",
            "shadowline 5.jpg"
        ]
    },
    "mens-varnyx-odran": {
        name: "Varnyx Odran",
        description: "The Varnyx Odran is not just a suit — it's armor for the modern monarch. Meant for those who walk with quiet dominance and unshakable poise, it's designed to envelop its wearer in shadowed elegance.",
        details: [
            "Fabric: Italian loomed charcoal-black velvet wool with micro-etched obsidian threadwork — barely visible, yet catching light in motion. Ultra-matte base to avoid sheen glare in photos or high lighting.",
            "Jacket: Single-button blazer with double-layered lapels: inner matte satin, outer velvet ridge. Reinforced spine seam with triple-stitch contouring for posture enhancement. Cuff buttons infused with black tourmaline (optional limited edition). Padded micro-mesh collar base for frictionless wear.",
            "Waistcoat: Corset-inspired tapering with hidden elasticity — adjusts to breath and movement. Underlayer treated with organic cooling silk.",
            "Trousers: Zero-crease front design with shadow seams. Structured with minimal break at the shoe for modern elegance. Seamless waistline with biometric stretch panel (for custom fits only)."
        ],
        sizes: {
            "2": { label: "2 (S)", chest: "38\"", waist: "30\"", shoulders: "16\"" },
            "4": { label: "4 (M)", chest: "40\"", waist: "32\"", shoulders: "17\"" },
            "6": { label: "6 (L)", chest: "42\"", waist: "34\"", shoulders: "18\"" },
            "8": { label: "8 (XL)", chest: "44\"", waist: "36\"", shoulders: "19\"" },
            "10": { label: "10 (XXL)", chest: "46\"", waist: "38\"", shoulders: "20\"" },
            "12": { label: "12 (XXXL)", chest: "48\"", waist: "40\"", shoulders: "21\"" }
        },
        images: [
            "Varnyx Odran 1.jpg",
            "Varnyx Odran 2.jpg",
            "Varnyx Odran 3.jpg",
            "Varnyx Odran 4.jpg",
            "Varnyx Odran 5.jpg",
            "Varnyx Odran 6.jpg"
        ]
    },
    womens: {
        name: "Celestia Noire",
        description: "A masterpiece of nocturnal elegance, the Celestia Noire Evening Gown embodies the mystique of midnight sophistication. This stunning creation features a deep, rich color palette that captures the essence of a starlit night, with intricate detailing that evokes the celestial beauty of the cosmos. Perfect for the woman who commands attention with understated luxury.",
        details: [
            "Color Palette: Deep midnight blue with silver and gold metallic accents",
            "Fabric & Materials: Premium silk satin with metallic thread embroidery; Hand-dyed chiffon overlays; Intricate French lace appliqué; Over 2,500 hand-stitched beads and crystals",
            "Silhouette: Elegant A-line silhouette with a fitted bodice and flowing skirt",
            "Neckline: Sophisticated V-neckline with delicate beading",
            "Sleeves: Cap sleeves with sheer overlay for ethereal elegance",
            "Embellishments: Scattered silver and crystal embellishments creating a starlit effect",
            "Back: Elegant back design with hidden zipper closure",
            "Train: Graceful sweep train for added drama and movement"
        ],
        sizes: {
            "2": { label: "2 (XS)", bust: "32\"", waist: "24\"", hips: "34\"", length: "58\"" },
            "4": { label: "4 (S)", bust: "34\"", waist: "26\"", hips: "36\"", length: "58\"" },
            "6": { label: "6 (M)", bust: "36\"", waist: "28\"", hips: "38\"", length: "58\"" },
            "8": { label: "8 (L)", bust: "38\"", waist: "30\"", hips: "40\"", length: "58\"" },
            "10": { label: "10 (XL)", bust: "40\"", waist: "32\"", hips: "42\"", length: "58\"" },
            "12": { label: "12 (XXL)", bust: "42\"", waist: "34\"", hips: "44\"", length: "58\"" },
            "14": { label: "14 (XXXL)", bust: "44\"", waist: "36\"", hips: "46\"", length: "58\"" }
        },
        images: [
            "Celestia Noire Evening Gown 1.jpg",
            "Celestia Noire Evening Gown 2.jpg",
            "Celestia Noire Evening Gown 3.jpg",
            "Celestia Noire Evening Gown 4.jpg"
        ]
    },
    accessory: {
        name: "Celestara",
        description: "Inspired by celestial beauty and stellar elegance. Evokes a sense of radiance, timelessness, and grandeur—perfect for a couture piece designed to captivate and linger in memory. The Celestara evening bag embodies the mystique of celestial light meeting earthly grace. This piece draws inspiration from constellations and golden stardust—meant for the woman who doesn't just enter a room, but redefines its center.",
        details: [
            "Color Palette: Primary: Champagne Gold; Accents: Soft Rose Metallic Thread, Crystal Silver Highlights",
            "Fabric & Materials: Custom-blend Silk Organza with metallic shimmer; Hand-dyed Chiffon with translucent layering; Intricate French Lace Appliqué; Over 3,000 hand-stitched beads, sequins, and Swarovski crystals",
            "Construction: Handcrafted leather base with celestial-inspired metallic embroidery",
            "Hardware: 24k gold-plated brass hardware with crystal embellishments",
            "Interior: Fully lined in silk with multiple compartments for organization",
            "Closure: Magnetic snap closure with decorative clasp featuring celestial motifs",
            "Dimensions: 25cm x 18cm x 8cm - perfect evening size",
            "Strap: Detachable chain strap with leather shoulder pad for comfort",
            "Embellishments: Hand-embroidered metallic thread pattern inspired by constellations and stardust"
        ],
        sizes: {
            "2": { label: "2 (XS)", bust: "32\"", waist: "24\"", hips: "34\"", length: "58\"" },
            "4": { label: "4 (S)", bust: "34\"", waist: "26\"", hips: "36\"", length: "58\"" },
            "6": { label: "6 (M)", bust: "36\"", waist: "28\"", hips: "38\"", length: "58\"" },
            "8": { label: "8 (L)", bust: "38\"", waist: "30\"", hips: "40\"", length: "58\"" },
            "10": { label: "10 (XL)", bust: "40\"", waist: "32\"", hips: "42\"", length: "58\"" },
            "12": { label: "12 (XXL)", bust: "42\"", waist: "34\"", hips: "44\"", length: "58\"" },
            "14": { label: "14 (XXXL)", bust: "44\"", waist: "36\"", hips: "46\"", length: "58\"" }
        },
        images: [
            "Celestara 1.jpg",
            "Celestara 2.jpg",
            "Celestara 3.jpg",
            "Celestara 4.jpg"
        ]
    },
    "seraphine-eclipse": {
        name: "Seraphine Eclipse",
        description: "A rare fusion of celestial elegance and refined luxury, the Seraphine Eclipse gown is designed for the woman who is both timeless and unforgettable. Crafted in rich navy velvet with a subtle iridescence, it evokes the still beauty of a midnight sky during an eclipse. This off-the-shoulder masterpiece gracefully sculpts the body with a figure-enhancing mermaid silhouette, cascading into a dramatic train. A golden embroidery trail winds diagonally from the bodice to the hem — an intricate motif of celestial vines, constellations, and cosmic flora. These details subtly reference a once-in-a-lifetime eclipse event, symbolizing uniqueness and quiet power.\n\nDesign Details:\nSilhouette: Off-the-shoulder neckline with a structured foldover collar; fitted through the bust, waist, and hips with a flared mermaid skirt and soft train.\nFabric: Outer: Liquid silk velvet in deep eclipse navy. Lining: Double-layered ivory silk charmeuse for breathable structure.\nEmbroidery & Embellishments: Hand-embroidered gold thread constellation branches and star clusters. Micro-beading with onyx crystals and golden seed pearls.\nBack Design: Concealed zip closure with an optional detachable moon-phase embroidered capelet. Celestial signs can be a Easter egg (custom order)",
        details: [
            "Silhouette: Off-the-shoulder neckline with a structured foldover collar; fitted through the bust, waist, and hips with a flared mermaid skirt and soft train.",
            "Fabric (Outer): Liquid silk velvet in deep eclipse navy",
            "Lining: Double-layered ivory silk charmeuse for breathable structure",
            "Embroidery: Hand-embroidered gold thread constellation branches and star clusters",
            "Embellishments: Micro-beading with onyx crystals and golden seed pearls",
            "Back Design: Concealed zip closure with optional detachable moon-phase embroidered capelet",
            "Easter Egg: Celestial signs can be custom ordered as a hidden detail"
        ],
        sizes: {
            "2": { label: "2 (XS)", bust: "32\"", waist: "24\"", hips: "34\"", length: "58\"" },
            "4": { label: "4 (S)", bust: "34\"", waist: "26\"", hips: "36\"", length: "58\"" },
            "6": { label: "6 (M)", bust: "36\"", waist: "28\"", hips: "38\"", length: "58\"" },
            "8": { label: "8 (L)", bust: "38\"", waist: "30\"", hips: "40\"", length: "58\"" },
            "10": { label: "10 (XL)", bust: "40\"", waist: "32\"", hips: "42\"", length: "58\"" },
            "12": { label: "12 (XXL)", bust: "42\"", waist: "34\"", hips: "44\"", length: "58\"" },
            "14": { label: "14 (XXXL)", bust: "44\"", waist: "36\"", hips: "46\"", length: "58\"" }
        },
        images: [
            "Seraphine Eclipse 1.jpg",
            "Seraphine Eclipse 2.jpg",
            "Seraphine Eclipse 3.jpg"
        ]
    },
    "seraphine-eclipse-royal": {
        name: "Seraphine Eclipse – Royal Collar Edition",
        description: "The Royal Collar Edition of the iconic Seraphine Eclipse gown elevates the original design into a form of celestial regality. Featuring the same midnight velvet silhouette and radiant gold embroidery, this edition is crowned with a double-layered sculpted collar — a bold architectural detail that gives the wearer a presence as commanding as the eclipse that inspired it. The embroidery cascades from collarbone to hem like a falling constellation, while the dual collar folds mirror the natural curves of a solar corona. Meant for women who wear power with poise, Seraphine Eclipse – Royal Collar Edition is where legacy and luminosity meet.\n\nDesign Details:\nSilhouette: Mermaid fit with flared train. Double off-shoulder fold-over collar, structured for dramatic elegance.\nFabric: Custom-dyed Eclipse Navy velvet. Lined in soft ivory silk charmeuse. Light-bonded internal shaping to support collar structure.\nEmbroidery: Celestial vine embroidered in gold thread. Accented with onyx seed beads and champagne micro-crystals. Represents the falling arc of stars during a total eclipse.\nUnique Feature – Royal Collar: Folded in two sculptural layers for increased shoulder definition and elegance. Inspired by eclipse corona flares.",
        details: [
            "Silhouette: Mermaid fit with flared train",
            "Royal Collar: Double off-shoulder fold-over collar, structured for dramatic elegance",
            "Fabric (Outer): Custom-dyed Eclipse Navy velvet",
            "Lining: Soft ivory silk charmeuse with light-bonded internal shaping",
            "Embroidery: Celestial vine in gold thread, accented with onyx seed beads and champagne micro-crystals",
            "Design Inspiration: Represents the falling arc of stars during a total eclipse",
            "Unique Feature: Royal Collar folded in two sculptural layers, inspired by eclipse corona flares"
        ],
        sizes: {
            "2": { label: "2 (XS)", bust: "32\"", waist: "24\"", hips: "34\"", length: "58\"" },
            "4": { label: "4 (S)", bust: "34\"", waist: "26\"", hips: "36\"", length: "58\"" },
            "6": { label: "6 (M)", bust: "36\"", waist: "28\"", hips: "38\"", length: "58\"" },
            "8": { label: "8 (L)", bust: "38\"", waist: "30\"", hips: "40\"", length: "58\"" },
            "10": { label: "10 (XL)", bust: "40\"", waist: "32\"", hips: "42\"", length: "58\"" },
            "12": { label: "12 (XXL)", bust: "42\"", waist: "34\"", hips: "44\"", length: "58\"" },
            "14": { label: "14 (XXXL)", bust: "44\"", waist: "36\"", hips: "46\"", length: "58\"" }
        },
        images: [
            "Seraphine Eclipse - Royal Collar Edition 1.jpg",
            "Seraphine Eclipse - Royal Collar Edition 2.jpg",
            "Seraphine Eclipse - Royal Collar Edition 3.jpg",
            "Seraphine Eclipse - Royal Collar Edition 4.jpg"
        ]
    }
};

// DOM Elements
const modal = document.getElementById('productModal');
const modalMainImg = document.getElementById('modalMainImg');
const modalProductName = document.getElementById('modalProductName');
const modalProductDescription = document.getElementById('modalProductDescription');
const modalProductDetails = document.getElementById('modalProductDetails');
const modalThumbnails = document.getElementById('modalThumbnails');
const closeBtn = document.querySelector('.close');
const loadingScreen = document.getElementById('loading-screen');

// Current product state
let currentProduct = null;
let currentImageIndex = 0;

// Performance tracking
let pageLoadStartTime = performance.now();

// Background video rotation
const bgVideos = [
  "video 1.mp4"
];
let currentBgVideo = 0;
let bgVideoInterval = null;

function playNextBgVideo() {
    const video = document.getElementById('bgVideo');
    if (!video) {
        console.error('Background video element not found');
        return;
    }
    
    currentBgVideo = (currentBgVideo + 1) % bgVideos.length;
    const nextVideo = bgVideos[currentBgVideo];
    console.log(`Playing next video: ${nextVideo}`);
    
    video.src = nextVideo;
    video.load();
    
    // Ensure video plays with proper error handling
    const playPromise = video.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.error('Error playing video:', error);
            // Try to play the next video if this one fails
            setTimeout(playNextBgVideo, 1000);
        });
    }
}

function startBgVideoRotation() {
    if (bgVideoInterval) clearInterval(bgVideoInterval);
    bgVideoInterval = setInterval(playNextBgVideo, 20000); // Increased to 20 seconds for better performance
    console.log('Background video rotation started');
}

function initializeBackgroundVideo() {
    const video = document.getElementById('bgVideo');
    if (!video) {
        console.error('Background video element not found');
        return;
    }
    
    console.log('Initializing background video with:', bgVideos[0]);
    
    // Set initial video
    video.src = bgVideos[0];
    video.load();
    
    // Add event listeners for better error handling
    video.addEventListener('loadeddata', function() {
        console.log('Video loaded successfully:', video.src);
        console.log('Video dimensions:', video.videoWidth, 'x', video.videoHeight);
        console.log('Container dimensions:', video.offsetWidth, 'x', video.offsetHeight);
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error('Error playing initial video:', error);
            });
        }
    });
    
    video.addEventListener('error', function(e) {
        console.error('Video error:', e);
        console.error('Error details:', video.error);
    });
    
    video.addEventListener('ended', function() {
        console.log('Video ended, playing next');
        playNextBgVideo();
    });
    
    // Start rotation
    startBgVideoRotation();
}

// For modals with their own background video
function showModalBgVideo(modalType) {
    const video = document.getElementById('bgVideo');
    if (!video) return;
    if (modalType === 'appointment') {
        video.src = 'video for the background for the  book appointment form 1.mp4';
    } else if (modalType === 'request-design') {
        video.src = 'video for the background of requwst design form  1.mp4';
    } else if (modalType === 'consult-stylist') {
        video.src = 'video for the background for the connect consultant form 1.mp4';
    }
    video.load();
    video.play();
    if (bgVideoInterval) clearInterval(bgVideoInterval);
}

function restoreMainBgVideo() {
    const video = document.getElementById('bgVideo');
    if (!video) return;
    video.src = bgVideos[currentBgVideo];
    video.load();
    video.play();
    startBgVideoRotation();
}

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing Maison de Luxe...');
    
    // Initialize all components without loading screen
    Promise.all([
        initializeNavigation(),
        initializeSmoothScrolling(),
        initializeProductGalleries(),
        initializeModal(),
        initializeAnimations(),
        initializeVideoBackground(),
        initializeImageHandling(),
        initializeAccessibility(),
        initializePerformanceMonitoring(),
        initializeCollectionTabs()
    ]).then(() => {
        // Initialize background video after other components
        initializeBackgroundVideo();
        
        console.log('✨ Maison de Luxe loaded successfully!');
        console.log('🔗 Available functions: scrollToSection, showCollection');
        console.log('🔗 Test navigation by clicking Home, Collections, or Discover Collection button');
        
    }).catch(error => {
        console.error('❌ Error during initialization:', error);
    });
});

// Make navigation functions available globally
window.scrollToSection = scrollToSection;
window.showCollection = showCollection;
window.restoreCollectionState = restoreCollectionState;

// Navigation functionality
function initializeNavigation() {
    return new Promise((resolve) => {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle) {
            navToggle.addEventListener('click', function() {
                const isExpanded = navMenu.classList.contains('active');
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
                
                // Update ARIA attributes
                navToggle.setAttribute('aria-expanded', !isExpanded);
                
                // No sliding animation - just show/hide
            });
        }

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Navbar scroll effect - OPTIMIZED
        let scrollTicking = false;
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', function() {
            if (!scrollTicking) {
                requestAnimationFrame(() => {
                    if (window.scrollY > 100) {
                        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                    } else {
                        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                        navbar.style.boxShadow = 'none';
                    }
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        });
        
        resolve();
    });
}

// Smooth scrolling with enhanced UX
function initializeSmoothScrolling() {
    return new Promise((resolve) => {
        // Only handle anchor links that don't have onclick handlers
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            // Skip if the anchor already has an onclick handler
            if (anchor.hasAttribute('onclick')) {
                return;
            }
            
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update active navigation
                    updateActiveNavigation(this.getAttribute('href'));
                }
            });
        });
        
        resolve();
    });
}

// Update active navigation based on scroll position
function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Global scroll function
function scrollToSection(sectionId) {
    console.log('🔄 scrollToSection called with:', sectionId);
    const section = document.getElementById(sectionId);
    console.log('Section element found:', section);
    
    if (section) {
        // Add visual feedback - highlight the section briefly
        section.style.outline = '2px solid #d4af37';
        section.style.outlineOffset = '10px';
        setTimeout(() => {
            section.style.outline = 'none';
        }, 2000);
        
        const headerOffset = 80;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        console.log('Scrolling to position:', offsetPosition);

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
        
        // Update active navigation
        updateActiveNavigation(`#${sectionId}`);
    } else {
        console.error('❌ Section not found:', sectionId);
    }
}

// Product gallery functionality with enhanced UX
function initializeProductGalleries() {
    return new Promise((resolve) => {
        // Initialize thumbnail galleries for each product
        document.querySelectorAll('.thumbnail-gallery').forEach(gallery => {
            const thumbnails = gallery.querySelectorAll('.thumbnail');
            const mainImage = gallery.parentElement.querySelector('.product-main-img');
            
            thumbnails.forEach((thumbnail, index) => {
                thumbnail.addEventListener('click', function() {
                    // Update active thumbnail
                    thumbnails.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Add loading state to main image
                    if (mainImage) {
                        mainImage.style.opacity = '0.7';
                        mainImage.style.transition = 'opacity 0.3s ease';
                        
                        // Update main image
                        mainImage.src = this.src;
                        mainImage.alt = this.alt;
                        
                        // Restore opacity after image loads
                        mainImage.onload = function() {
                            this.style.opacity = '1';
                        };
                    }
                });
            });
        });
        
        // Initialize size selectors
        initializeSizeSelectors();
        
        resolve();
    });
}

// Initialize size selectors
function initializeSizeSelectors() {
    const sizeSelects = document.querySelectorAll('.size-select');
    
    sizeSelects.forEach(select => {
        select.addEventListener('change', function() {
            const selectedSize = this.value;
            const productId = this.id;
            
            if (selectedSize && selectedSize !== 'custom') {
                // Track size selection
                trackEvent('size_selection', {
                    product: productId,
                    size: selectedSize
                });
                
                // Add visual feedback
                this.style.borderColor = '#8b7355';
                this.style.backgroundColor = 'rgba(139, 115, 85, 0.05)';
            } else if (selectedSize === 'custom') {
                this.style.borderColor = '#8b7355';
                this.style.backgroundColor = 'rgba(139, 115, 85, 0.05)';
            } else {
                this.style.borderColor = '#ddd';
                this.style.backgroundColor = 'white';
            }
        });
    });
}

// Handle size selection (for onclick handlers)
function handleSizeSelection(productType) {
    const select = document.getElementById(`${productType}-size`);
    const customForm = document.getElementById(`${productType}-custom-form`);
    
    if (select.value === 'custom') {
        customForm.style.display = 'block';
        customForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        customForm.style.display = 'none';
    }
}

// Submit custom size measurements
function submitCustomSize(productType) {
    const form = document.getElementById(`${productType}-custom-form`);
    const inputs = form.querySelectorAll('input[type="number"]');
    const measurements = {};
    
    // Collect measurements
    inputs.forEach(input => {
        if (input.value) {
            measurements[input.id.replace(`${productType}-`, '')] = input.value;
        }
    });
    
    // Validate that all measurements are provided
    if (Object.keys(measurements).length < 3) {
        alert('Please fill in all measurement fields.');
        return;
    }
    
    // Create custom size data
    const customSizeData = {
        productType: productType,
        measurements: measurements,
        timestamp: new Date().toISOString()
    };
    
    // Track custom size submission
    trackEvent('custom_size_submitted', customSizeData);
    
    // Show success message
    const submitBtn = form.querySelector('.submit-custom-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitted Successfully!';
    submitBtn.disabled = true;
    submitBtn.style.background = '#28a745';
    
    // Reset button after 3 seconds
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '#8b7355';
    }, 3000);
    
    // In a real application, you would send this data to your server
    console.log('Custom size submitted:', customSizeData);
    
    // You could also send this data via email or store it in a database
    // For now, we'll just log it to the console
    alert('Thank you! Your custom measurements have been submitted. We will contact you to confirm your order details.');
}

// Modal functionality with enhanced accessibility
function initializeModal() {
    return new Promise((resolve) => {
        // Close modal
        closeBtn.addEventListener('click', closeModal);
        
        // Close modal when clicking outside
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && modal.classList.contains('show')) {
                closeModal();
            }
        });
        
        // Trap focus within modal when open
        modal.addEventListener('keydown', function(event) {
            if (event.key === 'Tab') {
                const focusableElements = modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (event.shiftKey) {
                    if (document.activeElement === firstElement) {
                        lastElement.focus();
                        event.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        firstElement.focus();
                        event.preventDefault();
                    }
                }
            }
        });
        
        resolve();
    });
}

// Show product details modal
function showProductDetails(productType, event) {
    openProductModal(productType);
}

function openProductModal(productType) {
    currentProduct = productData[productType];
    currentImageIndex = 0;

    // Update modal content
    modalProductName.textContent = currentProduct.name;
    modalProductDescription.textContent = currentProduct.description;

    // Update modal images with loading state
    modalMainImg.style.opacity = '0.7';
    modalMainImg.src = currentProduct.images[0];
    modalMainImg.alt = currentProduct.name;

    modalMainImg.onload = function() {
        this.style.opacity = '1';
    };

    // Create thumbnail gallery
    modalThumbnails.innerHTML = '';
    currentProduct.images.forEach((image, index) => {
        const thumbnail = document.createElement('img');
        thumbnail.src = image;
        thumbnail.alt = `${currentProduct.name} - View ${index + 1}`;
        thumbnail.classList.toggle('active', index === 0);
        thumbnail.addEventListener('click', () => setModalImage(index));
        thumbnail.setAttribute('role', 'button');
        thumbnail.setAttribute('tabindex', '0');
        thumbnail.setAttribute('aria-label', `View ${currentProduct.name} image ${index + 1}`);
        // Add keyboard support
        thumbnail.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setModalImage(index);
            }
        });
        modalThumbnails.appendChild(thumbnail);
    });

    // Create product details list without size or custom sizing information
    modalProductDetails.innerHTML = '<ul class="product-details-list">';
    currentProduct.details.forEach(detail => {
        modalProductDetails.innerHTML += `<li>${detail}</li>`;
    });
    modalProductDetails.innerHTML += '</ul>';

    // Always append modal to body and set to fixed
    document.body.appendChild(modal);
    modal.style.position = 'fixed';
    modal.style.left = '0';
    modal.style.top = '0';
    modal.style.width = '100vw';
    modal.style.height = '100vh';

    // Show modal using .show class
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');

    // Track modal open event
    trackEvent('modal_opened', { product: productType });
}

// Set modal image with enhanced UX
function setModalImage(index) {
    if (!currentProduct) return;
    
    currentImageIndex = index;
    
    // Add loading state
    modalMainImg.style.opacity = '0.7';
    modalMainImg.src = currentProduct.images[index];
    
    modalMainImg.onload = function() {
        this.style.opacity = '1';
    };
    
    // Update active thumbnail
    const thumbnails = modalThumbnails.querySelectorAll('img');
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
    
    // Track image change
    trackEvent('image_changed', { product: currentProduct.name, image_index: index });
}

// Close modal with enhanced UX
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    clearAllOverlays();
    // Restore modal to body and reset styles
    document.body.appendChild(modal);
    modal.style.position = '';
    modal.style.left = '';
    modal.style.top = '';
    modal.style.width = '';
    modal.style.height = '';
}

// Initialize animations with intersection observer
function initializeAnimations() {
    return new Promise((resolve) => {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Track element visibility
                    trackEvent('element_visible', { 
                        element: entry.target.className,
                        id: entry.target.id 
                    });
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        document.querySelectorAll('.product-card, .section-title, .section-subtitle').forEach(el => {
            observer.observe(el);
        });
        
        // Parallax effect for hero section - OPTIMIZED
        let parallaxTicking = false;
        const hero = document.querySelector('.hero');
        window.addEventListener('scroll', function() {
            if (!parallaxTicking && hero) {
                requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    hero.style.transform = `translateY(${scrolled * 0.3}px)`; // Reduced parallax intensity
                    parallaxTicking = false;
                });
                parallaxTicking = true;
            }
        });
        
        resolve();
    });
}

// Initialize video background with fallback
function initializeVideoBackground() {
    return new Promise((resolve) => {
        const video = document.getElementById('bgVideo');
        if (video) {
            // Ensure video plays on mobile
            video.addEventListener('loadedmetadata', function() {
                video.play().catch(function(error) {
                    console.log('Video autoplay failed:', error);
                    // Fallback to static background
                    const videoBackground = document.querySelector('.video-background');
                    if (videoBackground) {
                        videoBackground.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)';
                    }
                });
            });
            
            // Fallback for browsers that don't support video
            video.addEventListener('error', function() {
                const videoBackground = document.querySelector('.video-background');
                if (videoBackground) {
                    videoBackground.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)';
                }
            });
            
            // Pause video when not visible for performance
            const videoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        video.play().catch(() => {});
                    } else {
                        video.pause();
                    }
                });
            });
            videoObserver.observe(video);
        }
        
        resolve();
    });
}

// Initialize image handling with error recovery
function initializeImageHandling() {
    return new Promise((resolve) => {
        // Handle image loading errors
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('error', function() {
                console.warn(`Failed to load image: ${this.src}`);
                this.style.display = 'none';
                const parent = this.parentElement;
                if (parent) {
                    parent.style.background = 'linear-gradient(135deg, #f8f8f8 0%, #e8e8e8 100%)';
                }
            });
            
            // Add loading state
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
            
            // Set initial opacity for smooth loading
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
        });
        
        resolve();
    });
}

// Initialize accessibility features
function initializeAccessibility() {
    return new Promise((resolve) => {
        // Add skip link
        const skipLink = document.createElement('a');
        skipLink.href = '#collections';
        skipLink.className = 'skip-link';
        skipLink.textContent = 'Skip to main content';
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Add focus indicators
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });
        
        document.addEventListener('mousedown', function() {
            document.body.classList.remove('keyboard-navigation');
        });
        
        // Add ARIA live regions for dynamic content
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.position = 'absolute';
        liveRegion.style.left = '-10000px';
        liveRegion.style.width = '1px';
        liveRegion.style.height = '1px';
        liveRegion.style.overflow = 'hidden';
        document.body.appendChild(liveRegion);
        
        resolve();
    });
}

// Initialize performance monitoring
function initializePerformanceMonitoring() {
    return new Promise((resolve) => {
        // Track page load performance
        window.addEventListener('load', function() {
            const loadTime = performance.now() - pageLoadStartTime;
            console.log(`📊 Page loaded in ${loadTime.toFixed(2)}ms`);
            
            // Track performance metrics
            trackEvent('page_load', { 
                load_time: loadTime,
                user_agent: navigator.userAgent 
            });
        });
        
        // Track user interactions
        document.addEventListener('click', function(e) {
            const target = e.target.closest('button, a');
            if (target) {
                trackEvent('user_interaction', { 
                    element: target.tagName,
                    text: target.textContent.trim().substring(0, 50)
                });
            }
        });
        
        resolve();
    });
}

// Utility function for tracking events
function trackEvent(eventName, data = {}) {
    // In a real application, this would send data to analytics
    console.log(`📈 Event: ${eventName}`, data);
}

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
if ('IntersectionObserver' in window) {
    lazyLoadImages();
}

// Add CSS for enhanced smooth animations
const style = document.createElement('style');
style.textContent = `
    .product-card, .section-title, .section-subtitle {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    
    .product-card.animate-in, .section-title.animate-in, .section-subtitle.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .modal-content {
        transform: scale(0.95);
        opacity: 0;
        transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    
    .modal-content.show {
        transform: scale(1);
        opacity: 1;
    }
    
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(10px);
        padding: 2rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }
    
    /* slideDown animation removed */
    
    .nav-menu a.active {
        color: #8b7355;
    }
    
    .nav-menu a.active::after {
        width: 100%;
    }
    
    .keyboard-navigation *:focus {
        outline: 2px solid #8b7355 !important;
        outline-offset: 2px !important;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
        
        .nav-menu.active {
            display: flex;
        }
    }
`;
document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    console.log('✨ Enhanced smooth animations loaded successfully!');
    console.log('🎨 Animation improvements include:');
    console.log('- Smoother cubic-bezier easing functions');
    console.log('- Enhanced hover effects with scale and shadow');
    console.log('- Improved modal animations');
    console.log('- Better floating animations');
    console.log('- Dramatic product card hover effects');
});

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.showProductDetails = showProductDetails;
window.closeModal = closeModal;
window.showCollection = showCollection;
window.handleSizeSelection = handleSizeSelection;
window.submitCustomSize = submitCustomSize;
window.openProductModal = openProductModal;

function setupBackgroundVideoRotation() {
  const video = document.getElementById('bgVideo');
  if (!video) return;
  
  // This function is now handled by the new initializeBackgroundVideo function
  console.log('Background video rotation setup complete');
}

// Collection tabs functionality
function initializeCollectionTabs() {
    return new Promise((resolve) => {
        console.log('🔧 Initializing collection tabs...');
        const tabs = document.querySelectorAll('.collection-tab');
        const collections = document.querySelectorAll('.collection-content');
        
        console.log('Found tabs:', tabs.length, 'collections:', collections.length);
        
        // Ensure no collection is active by default
        tabs.forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
            console.log('✅ Reset tab:', tab.textContent.trim());
        });
        
        collections.forEach(collection => {
            collection.classList.remove('active');
            collection.style.display = 'none';
            console.log('✅ Hidden collection:', collection.id);
            
            // Reset button animations
            const button = collection.querySelector('.mens-collection-btn, .womens-collection-btn');
            const subtitle = collection.querySelector('.mens-collection-subtitle, .womens-collection-subtitle');
            
            if (button) {
                button.style.opacity = '0';
                button.style.transform = 'translateY(30px) scale(0.9)';
            }
            
            if (subtitle) {
                subtitle.style.opacity = '0';
                subtitle.style.transform = 'translateY(20px)';
            }
        });
        
        // No collection is shown by default - user must click a button to see content
        console.log('💡 No collection is pre-selected - user must click Men or Women button to see content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetCollection = this.getAttribute('aria-controls');
                const collectionType = targetCollection.replace('-collection', '');
                
                // Use the global showCollection function for consistency
                showCollection(collectionType);
            });
        });
        
        console.log('🎯 Collection tabs initialized - waiting for user interaction');
        resolve();
    });
}

// Global function for collection switching (for onclick handlers)
function showCollection(collectionType) {
    console.log('🔄 showCollection called with:', collectionType);
    
    const tabs = document.querySelectorAll('.collection-tab');
    const collections = document.querySelectorAll('.collection-content');
    console.log('Found tabs:', tabs.length, 'collections:', collections.length);
    
    // Update tab states
    tabs.forEach(tab => {
        const isTarget = tab.getAttribute('aria-controls') === `${collectionType}-collection`;
        tab.classList.toggle('active', isTarget);
        tab.setAttribute('aria-selected', isTarget);
    });
    
    // Update collection visibility
    collections.forEach(collection => {
        const isTarget = collection.id === `${collectionType}-collection`;
        
        if (isTarget) {
            // Show the target collection
            collection.classList.add('active');
            collection.style.display = 'block';
            
            // Trigger animations for content elements
            setTimeout(() => {
                const subtitle = collection.querySelector('.mens-collection-subtitle, .womens-collection-subtitle');
                const button = collection.querySelector('.mens-collection-btn, .womens-collection-btn');
                
                if (subtitle) {
                    subtitle.style.opacity = '1';
                    subtitle.style.transform = 'translateY(0) scale(1)';
                }
                
                if (button) {
                    setTimeout(() => {
                        button.style.opacity = '1';
                        button.style.transform = 'translateY(0) scale(1) rotateX(0deg)';
                    }, 200);
                }
            }, 100);
            
        } else {
            // Hide other collections
            collection.classList.remove('active');
            collection.style.display = 'none';
            
            // Reset animations
            const button = collection.querySelector('.mens-collection-btn, .womens-collection-btn');
            const subtitle = collection.querySelector('.mens-collection-subtitle, .womens-collection-subtitle');
            
            if (button) {
                button.style.opacity = '0';
                button.style.transform = 'translateY(50px) scale(0.7) rotateX(15deg)';
            }
            
            if (subtitle) {
                subtitle.style.opacity = '0';
                subtitle.style.transform = 'translateY(30px) scale(0.9)';
            }
        }
    });
    
    // Track collection switch
    trackEvent('collection_switch', {
        collection: collectionType
    });
}



// 360° Viewer Functions
function open360Viewer(productType) {
    console.log('Opening 360° viewer for:', productType);
    const modal = document.getElementById('viewer360Modal');
    const image = document.getElementById('viewer360Image');
    const productName = document.getElementById('viewer360ProductName');
    const productDescription = document.getElementById('viewer360ProductDescription');
    
    if (!modal) {
        console.error('360° viewer modal not found!');
        return;
    }
    
    // Set current product for 360° viewer
    currentProduct = productType;
    
    // Set product data
    const product = productData[productType];
    if (product) {
        productName.textContent = product.name;
        productDescription.textContent = product.description;
        
        // Set initial image (front view)
        image.src = product.images[0];
        current360Angle = 0;
        update360AngleButtons();
    }
    
    // Ensure modal is properly displayed
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Force visibility of modal content
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.visibility = 'visible';
        modalContent.style.opacity = '1';
        /* modalSlideIn animation removed */
    }
    
    console.log('360° viewer modal opened successfully');
}

function close360Viewer() {
    console.log('Closing 360° viewer');
    const modal = document.getElementById('viewer360Modal');
    if (modal) {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        clearAllOverlays();
    }
}

let current360Angle = 0;
const angleImages = {
    "mens-regal": {
        0: "Regal Nocturne Embroidered Velvet Dinner Jacket 1.jpg",
        90: "Regal Nocturne Embroidered Velvet Dinner Jacket 2.jpg",
        180: "Regal Nocturne Embroidered Velvet Dinner Jacket 3.jpg",
        270: "Regal Nocturne Embroidered Velvet Dinner Jacket 4.jpg"
    },
    "mens-regent": {
        0: "Regent Nocturne 1.jpg",
        90: "Regent Nocturne 2.jpg",
        180: "Regent Nocturne 3.jpg",
        270: "Regent Nocturne 4.jpg"
    },
    womens: {
        0: "Celestia Noire Evening Gown 1.jpg",
        90: "Celestia Noire Evening Gown 2.jpg",
        180: "Celestia Noire Evening Gown 3.jpg",
        270: "Celestia Noire Evening Gown 4.jpg"
    }
};

function rotate360(direction) {
    if (direction === 'left') {
        current360Angle = (current360Angle - 90 + 360) % 360;
    } else {
        current360Angle = (current360Angle + 90) % 360;
    }
    
    update360View();
}

function set360Angle(angle) {
    current360Angle = angle;
    update360View();
}

function update360View() {
    const image = document.getElementById('viewer360Image');
    // Use the product type that was passed to open360Viewer
    const productType = currentProduct || 'mens-regal';
    
    if (angleImages[productType] && angleImages[productType][current360Angle]) {
        image.src = angleImages[productType][current360Angle];
        image.style.transform = `rotate(${current360Angle}deg)`;
    }
    
    update360AngleButtons();
}

function update360AngleButtons() {
    document.querySelectorAll('.angle-btn').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.angle) === current360Angle) {
            btn.classList.add('active');
        }
    });
}

function getCurrentProductType() {
    // Determine current product type based on active collection
    const mensCollection = document.getElementById('mens-collection');
    const womensCollection = document.getElementById('womens-collection');
    
    if (mensCollection.classList.contains('active')) {
        // Check which product is currently active in the modal
        if (currentProduct && currentProduct.startsWith('mens-')) {
            return currentProduct;
        }
        return 'mens-regal'; // Default to first men's product
    } else if (womensCollection.classList.contains('active')) {
        return 'womens';
    }
    return 'mens-regal'; // Default to first men's product
}

// Appointment Booking Functions
function openAppointmentBooking() {
    console.log('=== OPENING APPOINTMENT BOOKING ===');
    console.log('Function called successfully');
    
    const modal = document.getElementById('appointmentModal');
    
    if (!modal) {
        console.error('❌ Appointment modal not found!');
        return;
    }
    
    console.log('✅ Modal found:', modal);
    console.log('✅ Modal ID:', modal.id);
    console.log('✅ Modal classes:', modal.className);
    console.log('✅ Modal display style:', modal.style.display);
    console.log('✅ Modal computed display:', window.getComputedStyle(modal).display);
    
    // Set minimum date to today
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        console.log('✅ Date input min set to:', today);
    } else {
        console.error('❌ Date input not found!');
    }
    
    // Ensure modal is properly displayed
    console.log('🔄 Adding show class...');
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    console.log('✅ After adding show class:', modal.className);
    console.log('✅ Modal display style after:', modal.style.display);
    console.log('✅ Modal computed display after:', window.getComputedStyle(modal).display);
    
    // Force visibility of modal content
    const modalContent = modal.querySelector('.luxury-modal-content');
    if (modalContent) {
        modalContent.style.visibility = 'visible';
        modalContent.style.opacity = '1';
        console.log('✅ Modal content found and styled');
    } else {
        console.error('❌ Modal content not found!');
    }
    
    // Add form submission handler
    const form = document.getElementById('appointmentForm');
    if (form) {
        form.onsubmit = handleAppointmentSubmission;
        console.log('✅ Form submission handler added');
    } else {
        console.error('❌ Appointment form not found!');
    }
    
    console.log('🎉 Appointment booking modal opened successfully');
    console.log('=== END OPENING APPOINTMENT BOOKING ===');
}

function closeAppointmentBooking() {
    console.log('Closing appointment booking');
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        clearAllOverlays();
        const form = document.getElementById('appointmentForm');
        if (form) {
            form.reset();
        }
    }
}

function handleAppointmentSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const appointmentData = {
        name: formData.get('appointmentName') || document.getElementById('appointmentName').value,
        email: formData.get('appointmentEmail') || document.getElementById('appointmentEmail').value,
        phone: formData.get('appointmentPhone') || document.getElementById('appointmentPhone').value,
        date: formData.get('appointmentDate') || document.getElementById('appointmentDate').value,
        time: formData.get('appointmentTime') || document.getElementById('appointmentTime').value,
        service: formData.get('appointmentService') || document.getElementById('appointmentService').value,
        notes: formData.get('appointmentNotes') || document.getElementById('appointmentNotes').value
    };
    
    // Simulate API call
    console.log('Appointment booking data:', appointmentData);
    
    // Show success message
    showNotification('Appointment booked successfully! We\'ll contact you soon.', 'success');
    
    // Close modal
    closeAppointmentBooking();
}

// Custom Design Request Functions
function openCustomDesignRequest() {
    console.log('Opening custom design request');
    const modal = document.getElementById('customDesignModal');
    
    if (!modal) {
        console.error('Custom design modal not found!');
        return;
    }
    
    // Ensure modal is properly displayed
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Force visibility of modal content
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.visibility = 'visible';
        modalContent.style.opacity = '1';
        /* modalSlideIn animation removed */
    }
    
    // Add form submission handler
    const form = document.getElementById('customDesignForm');
    if (form) {
        form.onsubmit = handleCustomDesignSubmission;
    }
    
    console.log('Custom design request modal opened successfully');
}

function closeCustomDesignRequest() {
    console.log('Closing custom design request');
    const modal = document.getElementById('customDesignModal');
    if (modal) {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        clearAllOverlays();
        const form = document.getElementById('customDesignForm');
        if (form) {
            form.reset();
        }
    }
}

function handleCustomDesignSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const designData = {
        name: formData.get('designName') || document.getElementById('designName').value,
        email: formData.get('designEmail') || document.getElementById('designEmail').value,
        phone: formData.get('designPhone') || document.getElementById('designPhone').value,
        type: formData.get('designType') || document.getElementById('designType').value,
        occasion: formData.get('designOccasion') || document.getElementById('designOccasion').value,
        budget: formData.get('designBudget') || document.getElementById('designBudget').value,
        timeline: formData.get('designTimeline') || document.getElementById('designTimeline').value,
        description: formData.get('designDescription') || document.getElementById('designDescription').value
    };
    
    // Handle file upload
    const fileInput = document.getElementById('designInspiration');
    if (fileInput.files.length > 0) {
        designData.files = Array.from(fileInput.files).map(file => file.name);
    }
    
    // Simulate API call
    console.log('Custom design request data:', designData);
    
    // Show success message
    showNotification('Custom design request submitted! Our team will review and contact you.', 'success');
    
    // Close modal
    closeCustomDesignRequest();
}

// Virtual Consultation Functions
function openVirtualConsultation() {
    console.log('Opening virtual consultation');
    const modal = document.getElementById('virtualConsultationModal');
    
    if (!modal) {
        console.error('Virtual consultation modal not found!');
        return;
    }
    
    // Set minimum date to today
    const dateInput = document.getElementById('consultationDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
    
    // Ensure modal is properly displayed
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Force visibility of modal content
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.visibility = 'visible';
        modalContent.style.opacity = '1';
        /* modalSlideIn animation removed */
    }
    
    // Add form submission handler
    const form = document.getElementById('virtualConsultationForm');
    if (form) {
        form.onsubmit = handleConsultationSubmission;
    }
    
    console.log('Virtual consultation modal opened successfully');
}

function closeVirtualConsultation() {
    console.log('Closing virtual consultation');
    const modal = document.getElementById('virtualConsultationModal');
    if (modal) {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        clearAllOverlays();
        const form = document.getElementById('virtualConsultationForm');
        if (form) {
            form.reset();
        }
    }
}

function handleConsultationSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const consultationData = {
        name: formData.get('consultationName') || document.getElementById('consultationName').value,
        email: formData.get('consultationEmail') || document.getElementById('consultationEmail').value,
        phone: formData.get('consultationPhone') || document.getElementById('consultationPhone').value,
        date: formData.get('consultationDate') || document.getElementById('consultationDate').value,
        time: formData.get('consultationTime') || document.getElementById('consultationTime').value,
        type: formData.get('consultationType') || document.getElementById('consultationType').value,
        notes: formData.get('consultationNotes') || document.getElementById('consultationNotes').value
    };
    
    // Simulate API call
    console.log('Virtual consultation data:', consultationData);
    
    // Show success message
    showNotification('Virtual consultation scheduled! We\'ll send you a confirmation email.', 'success');
    
    // Close modal
    closeVirtualConsultation();
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// PWA Support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Initialize new features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add click outside to close for all modals
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.classList.remove('show');
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Add escape key to close modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[aria-hidden="false"]');
            openModals.forEach(modal => {
                modal.classList.remove('show');
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            });
        }
    });
    
    console.log('✨ New features initialized successfully!');
});

// Utility function to always unlock body scroll and remove blur/overlay classes
function clearAllOverlays() {
    console.log('Clearing all overlays');
    document.body.style.overflow = '';
    document.body.classList.remove('blurred', 'modal-open', 'loaded');
    
    // Close all modals
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
    });
    
    // Hide any modal backdrops or overlays
    document.querySelectorAll('.modal-backdrop, .video-overlay').forEach(el => {
        el.style.display = 'none';
    });
    
    // Remove blur filter from main content if present
    const main = document.querySelector('main');
    if (main && main.style.filter) {
        main.style.filter = '';
    }
    
    // Ensure all modal content is properly reset
    document.querySelectorAll('.modal-content').forEach(content => {
        content.style.visibility = 'visible';
        content.style.opacity = '1';
    });
}

// On DOMContentLoaded, always clear overlays just in case
window.addEventListener('DOMContentLoaded', function() {
    clearAllOverlays();
}); 

// Typing animation for hero tagline
function typeTaglines() {
    const taglines = [
        "Where luxury meets artistry in every stitch",
        "Crafted for those who demand perfection"
    ];
    const taglineElement = document.getElementById('animated-tagline');
    let taglineIndex = 0;
    let charIndex = 0;

    function typeNextChar() {
        if (!taglineElement) return;
        if (charIndex < taglines[taglineIndex].length) {
            taglineElement.textContent += taglines[taglineIndex][charIndex];
            charIndex++;
            setTimeout(typeNextChar, 45);
        } else {
            // Pause, then erase and type next tagline
            setTimeout(() => {
                eraseTagline();
            }, 1200);
        }
    }

    function eraseTagline() {
        if (!taglineElement) return;
        if (charIndex > 0) {
            taglineElement.textContent = taglines[taglineIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(eraseTagline, 20);
        } else {
            // Move to next tagline
            taglineIndex = (taglineIndex + 1) % taglines.length;
            setTimeout(typeNextChar, 400);
        }
    }

    // Start typing the first tagline
    taglineElement.textContent = '';
    typeNextChar();
} 

// Initialize only the original typing animation on DOMContentLoaded
window.addEventListener('DOMContentLoaded', function() {
    typeTaglines();
}); 

document.addEventListener('DOMContentLoaded', function() {
    if (typeof startBgVideoRotation === 'function') {
        startBgVideoRotation();
    } else if (typeof setupBackgroundVideoRotation === 'function') {
        setupBackgroundVideoRotation();
    }
}); 

// --- Scroll Position Restoration Logic ---
// Restore scroll position and collection tab if coming back from product details
window.addEventListener('DOMContentLoaded', function() {
  const scrollPosition = sessionStorage.getItem('scrollPosition');
  const activeCollection = sessionStorage.getItem('activeCollection');
  if (activeCollection) {
    // Don't show loading screen when restoring collection state
    // Just restore the collection without the loading animation
    restoreCollectionState(activeCollection);
    sessionStorage.removeItem('activeCollection');
  }
  if (scrollPosition) {
    window.scrollTo(0, parseInt(scrollPosition, 10));
    sessionStorage.removeItem('scrollPosition');
  }
});

// Function to restore collection state without loading screen
function restoreCollectionState(collectionType) {
    console.log('🔄 Restoring collection state for:', collectionType);
    
    const tabs = document.querySelectorAll('.collection-tab');
    const collections = document.querySelectorAll('.collection-content');
    
    // Update tab states
    tabs.forEach(tab => {
        const isTarget = tab.getAttribute('aria-controls') === `${collectionType}-collection`;
        tab.classList.toggle('active', isTarget);
        tab.setAttribute('aria-selected', isTarget);
    });
    
    // Update collection visibility
    collections.forEach(collection => {
        const isTarget = collection.id === `${collectionType}-collection`;
        
        if (isTarget) {
            // Show the target collection
            collection.classList.add('active');
            collection.style.display = 'block';
            
            // Trigger animations for content elements
            setTimeout(() => {
                const subtitle = collection.querySelector('.mens-collection-subtitle, .womens-collection-subtitle');
                const button = collection.querySelector('.mens-collection-btn, .womens-collection-btn');
                
                if (subtitle) {
                    subtitle.style.opacity = '1';
                    subtitle.style.transform = 'translateY(0) scale(1)';
                }
                
                if (button) {
                    setTimeout(() => {
                        button.style.opacity = '1';
                        button.style.transform = 'translateY(0) scale(1) rotateX(0deg)';
                    }, 200);
                }
            }, 100);
            
        } else {
            // Hide other collections
            collection.classList.remove('active');
            collection.style.display = 'none';
            
            // Reset animations
            const button = collection.querySelector('.mens-collection-btn, .womens-collection-btn');
            const subtitle = collection.querySelector('.mens-collection-subtitle, .womens-collection-subtitle');
            
            if (button) {
                button.style.opacity = '0';
                button.style.transform = 'translateY(50px) scale(0.7) rotateX(15deg)';
            }
            
            if (subtitle) {
                subtitle.style.opacity = '0';
                subtitle.style.transform = 'translateY(30px) scale(0.9)';
            }
        }
    });
}

// Add scroll position saving to product view buttons
function initializeScrollPositionSaving() {
  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      sessionStorage.setItem('scrollPosition', window.scrollY);
      // Find which collection tab is active
      let activeCollection = 'mens';
      if (document.getElementById('womens-collection').classList.contains('active')) {
        activeCollection = 'womens';
      }
      sessionStorage.setItem('activeCollection', activeCollection);
    });
  });
}

// Patch initializeProductGalleries to also initialize scroll position saving
const originalInitializeProductGalleries = initializeProductGalleries;
function initializeProductGalleriesPatched() {
  if (typeof originalInitializeProductGalleries === 'function') {
    originalInitializeProductGalleries();
  }
  initializeScrollPositionSaving();
}
// Replace the original function with the patched one
initializeProductGalleries = initializeProductGalleriesPatched; 

// Make navigation functions available globally
window.scrollToSection = scrollToSection;
window.showCollection = showCollection;
window.restoreCollectionState = restoreCollectionState;



