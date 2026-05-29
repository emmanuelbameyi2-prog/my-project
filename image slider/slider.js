  const slidesContainer = document.getElementById('slides');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const dotsContainer = document.getElementById('dots');
    const progressBar = document.getElementById('progress');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const nextTextBtn = document.getElementById('nextTextBtn');
    const slideCount = slides.length;
    let activeIndex = 0;
    let intervalId = null;
    const intervalMs = 5000;

    function updateSlider() {
      slidesContainer.style.transform = `translateX(-${activeIndex * 100}%)`;
      document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === activeIndex);
      });
      const progressPct = ((activeIndex + 1) / slideCount) * 100;
      progressBar.style.width = `${progressPct}%`;
    }

    function goToSlide(index) {
      activeIndex = (index + slideCount) % slideCount;
      updateSlider();
      resetAutoPlay();
    }

    function nextSlide() {
      goToSlide(activeIndex + 1);
    }

    function prevSlide() {
      goToSlide(activeIndex - 1);
    }

    function createDots() {
      for (let i = 0; i < slideCount; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot';
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    function resetAutoPlay() {
      clearInterval(intervalId);
      intervalId = setInterval(nextSlide, intervalMs);
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    nextTextBtn.addEventListener('click', nextSlide);
    createDots();
    updateSlider();
    resetAutoPlay();

    // Pause auto slide while user interacts with carousel.
    ['mouseenter', 'touchstart'].forEach((eventName) => {
      slidesContainer.addEventListener(eventName, () => clearInterval(intervalId));
    });

    ['mouseleave', 'touchend'].forEach((eventName) => {
      slidesContainer.addEventListener(eventName, resetAutoPlay);
    });