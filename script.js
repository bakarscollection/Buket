document.addEventListener('DOMContentLoaded', function() {
    const carouselTrack = document.getElementById('carousel-track');
    const navContainer = document.getElementById('carousel-nav');
    const waCta = document.getElementById('wa-cta');
    const slides = Array.from(carouselTrack.children);
    const totalSlides = slides.length;
    let currentIndex = 0;
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    
    const autoSlideInterval = 5000; // Geser otomatis setiap 5 detik
    let autoSlideTimer;
    
    // --- Fungsionalitas WhatsApp CTA ---
    const productName = "Buket";
    const waNumber = "6285799929377"; // Ganti dengan nomor WhatsApp Anda
    const prefilledMessage = encodeURIComponent(`Halo BaKar's Collection, saya ingin memesan ${productName}. Mohon info ketersediaan dan cara pemesanannya ya. Terima kasih.`);
    
    waCta.href = `https://wa.me/${waNumber}?text=${prefilledMessage}`;
    
    // --- Fungsionalitas Carousel ---

    // 1. Buat Indikator Navigasi (Titik-Titik)
    const updateDots = () => {
        navContainer.innerHTML = '';
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('nav-dot');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => moveToSlide(index));
            navContainer.appendChild(dot);
        });
    };

    // 2. Fungsi Pindah Slide
    const moveToSlide = (index) => {
        currentIndex = (index + totalSlides) % totalSlides; // Pastikan index valid
        const offset = -currentIndex * 100;
        carouselTrack.style.transform = `translateX(${offset}%)`;
        updateDots();
        resetAutoSlide(); // Reset timer saat pindah manual/dot
    };

    // 3. Auto Slide
    const startAutoSlide = () => {
        autoSlideTimer = setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, autoSlideInterval);
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideTimer);
        startAutoSlide();
    };

    // 4. Drag/Swipe Fungsionalitas
    const getPositionX = (event) => event.touches ? event.touches[0].clientX : event.clientX;

    const touchStart = (index) => (event) => {
        currentIndex = index;
        startPos = getPositionX(event);
        isDragging = true;
        carouselTrack.style.transition = 'none'; // Matikan transisi saat drag
        clearInterval(autoSlideTimer); // Hentikan auto-slide saat mulai drag
    };

    const touchMove = (event) => {
        if (!isDragging) return;
        const currentPos = getPositionX(event);
        currentTranslate = prevTranslate + currentPos - startPos;
        
        // Batasi geseran sedikit
        const limit = 50; 
        const maxTranslate = 0;
        const minTranslate = -(totalSlides - 1) * 100;

        if (currentTranslate > maxTranslate + limit) currentTranslate = maxTranslate + limit;
        if (currentTranslate < minTranslate - limit) currentTranslate = minTranslate - limit;

        carouselTrack.style.transform = `translateX(${currentTranslate}px)`;
    };

    const touchEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        carouselTrack.style.transition = 'transform 0.5s ease-in-out';
        
        const movedBy = getPositionX(event) - startPos;

        // Tentukan pindah slide jika digeser lebih dari 50px
        if (movedBy < -50) {
            moveToSlide(currentIndex + 1); // Geser ke kiri -> next slide
        } else if (movedBy > 50) {
            moveToSlide(currentIndex - 1); // Geser ke kanan -> prev slide
        } else {
            // Kembali ke posisi slide saat ini
            moveToSlide(currentIndex);
        }

        prevTranslate = -currentIndex * slides[0].clientWidth;
        startAutoSlide(); // Mulai lagi auto-slide
    };
    
    // Inisialisasi Event Listeners Drag/Swipe
    carouselTrack.addEventListener('mousedown', touchStart(currentIndex));
    carouselTrack.addEventListener('touchstart', touchStart(currentIndex));
    window.addEventListener('mousemove', touchMove);
    window.addEventListener('touchmove', touchMove);
    window.addEventListener('mouseup', touchEnd);
    window.addEventListener('touchend', touchEnd);

    // Inisialisasi
    updateDots();
    startAutoSlide();

});