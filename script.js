document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobil Navbar Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. 5. Satır: Apple TV+ 1000px Carousel (5 saniyede bir yumuşak geçiş)
  const tvTrack = document.getElementById("tvCarouselTrack");
  const tvDotsContainer = document.getElementById("tvDots");

  if (tvTrack && tvDotsContainer) {
    const slides = Array.from(tvTrack.children);
    let currentSlide = 0;

    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = idx === 0 ? "tv-dot active" : "tv-dot";
      dot.setAttribute("aria-label", `Slayt ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      tvDotsContainer.appendChild(dot);
    });

    const dots = Array.from(tvDotsContainer.children);

    function goToSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      tvTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentSlide);
      });
    }

    setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }

  // 3. 6. Satır: 500px Yatay Carousel (20px margin'li kartlar)
  const miniTrack = document.getElementById("miniCarouselTrack");
  const miniViewport = document.getElementById("miniCarouselViewport");

  if (miniTrack && miniViewport) {
    const cards = Array.from(miniTrack.children);
    let miniIndex = 0;

    function updateMiniCarousel() {
      const cardStyle = window.getComputedStyle(cards[0]);
      const cardWidth = cards[0].offsetWidth + parseInt(cardStyle.marginRight, 10);
      const maxOffset = Math.max(0, miniTrack.scrollWidth - miniViewport.clientWidth);
      const nextOffset = miniIndex * cardWidth;

      if (nextOffset >= maxOffset) {
        miniIndex = 0;
        miniTrack.style.transform = "translateX(0px)";
      } else {
        miniTrack.style.transform = `translateX(-${nextOffset}px)`;
      }
    }

    setInterval(() => {
      miniIndex += 1;
      updateMiniCarousel();
    }, 3500);
  }
});
