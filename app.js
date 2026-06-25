// CleanHome App JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Add active state to navbar links on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Handle CTA button clicks
    const ctaButtons = document.querySelectorAll('.btn-cta');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = button.getAttribute('href');
            
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // --- VIDEO INTERACTION SIMULATOR ---
    const videoOverlay = document.getElementById('videoOverlay');
    const customVideo = document.getElementById('customVideo');
    const videoPlayPause = document.getElementById('videoPlayPause');
    const videoSubtitle = document.getElementById('videoSubtitle');
    const progressBar = document.getElementById('progressBar');
    const videoTime = document.getElementById('videoTime');

    let isPlaying = false;
    let videoTimer = null;
    let videoSeconds = 0;

    const subtitles = [
        { time: 0, text: '"Trước đây, cuối tuần của tôi là ác mộng với đống việc nhà chồng chất..."' },
        { time: 5, text: '"Nhìn bạn bè đi chơi dã ngoại còn mình cặm cụi giặt giũ, tôi thấy tủi thân vô cùng."' },
        { time: 10, text: '"Nhưng từ khi biết đến CleanHome, mọi thứ đã thay đổi hoàn toàn!"' },
        { time: 15, text: '"Chỉ cần đặt lịch trong 60 giây, các bạn nhân viên đã đến làm sạch bóng mọi ngóc ngách."' },
        { time: 20, text: '"Giờ đây gia đình tôi có thể vui vẻ thảnh thơi nhâm nhi trà bánh cuối tuần."' },
        { time: 25, text: '"CleanHome thực sự là người cứu rỗi những ngày nghỉ của tôi! Rất khuyên dùng!"' }
    ];

    function startVideo() {
        videoOverlay.style.display = 'none';
        customVideo.style.display = 'flex';
        isPlaying = true;
        
        videoTimer = setInterval(() => {
            if (isPlaying) {
                videoSeconds++;
                if (videoSeconds > 30) {
                    videoSeconds = 0;
                }
                
                // Update progress bar
                const percent = (videoSeconds / 30) * 100;
                progressBar.style.width = percent + '%';
                
                // Update time display
                const displaySec = videoSeconds < 10 ? '0' + videoSeconds : videoSeconds;
                videoTime.textContent = `0:${displaySec} / 0:30`;
                
                // Update subtitle text
                const activeSubtitle = subtitles.slice().reverse().find(s => videoSeconds >= s.time);
                if (activeSubtitle) {
                    videoSubtitle.textContent = activeSubtitle.text;
                }
            }
        }, 1000);
    }

    videoOverlay.addEventListener('click', startVideo);

    videoPlayPause.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (isPlaying) {
            videoPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            videoPlayPause.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
    });

    // --- ESTIMATOR & BOOKING FORM ---
    const homeSizeSelect = document.getElementById('homeSize');
    const estimatedPrice = document.getElementById('estimatedPrice');
    const bookingForm = document.getElementById('bookingForm');
    const bookingSuccess = document.getElementById('bookingSuccess');
    const btnResetBooking = document.getElementById('btnResetBooking');
    
    // Set default date to tomorrow
    const bookDateInput = document.getElementById('bookDate');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    bookDateInput.value = tomorrow.toISOString().split('T')[0];
    bookDateInput.min = tomorrow.toISOString().split('T')[0];

    function updatePrice() {
        const size = parseInt(homeSizeSelect.value);
        let price = 350000;
        
        if (size === 50) {
            price = 280000;
        } else if (size === 80) {
            price = 390000;
        } else if (size === 120) {
            price = 590000;
        } else if (size === 150) {
            price = 890000;
        }
        
        estimatedPrice.textContent = price.toLocaleString('vi-VN') + 'đ';
    }

    homeSizeSelect.addEventListener('change', updatePrice);
    updatePrice(); // Initial calculate

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Show success screen
        bookingSuccess.style.display = 'flex';
    });

    btnResetBooking.addEventListener('click', () => {
        bookingForm.reset();
        updatePrice();
        bookingSuccess.style.display = 'none';
    });

    // --- LEAD GENERATOR FORM ---
    const leadForm = document.getElementById('leadForm');
    const leadSuccess = document.getElementById('leadSuccess');

    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        leadForm.style.display = 'none';
        leadSuccess.style.display = 'flex';
    });
});
