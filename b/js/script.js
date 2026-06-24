// ---- Scroll Reveal ----
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => revealObserver.observe(el));

// ---- Countdown Timer ----
// تاریخ تولد دوستت رو اینجا با ساعت بحرین (UTC+3) بگذار
const birthdayTarget = new Date("2026-07-05T00:00:00+03:00"); // <- این تاریخ رو عوض کن

function updateCountdown() {
  const now = new Date();
  const diff = birthdayTarget - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML = "<p style='color:var(--color-red-bright); font-size:1.5rem;'>It's your birthday! 🎉</p>";
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("cd-seconds").textContent = String(seconds).padStart(2, "0");
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// ---- Music Player ----
document.querySelectorAll('.track-number').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.track-item');
    const audio = item.querySelector('.track-audio');

    if (audio.paused) {
      // pause every other track first
      document.querySelectorAll('.track-audio').forEach(a => {
        if (a !== audio) a.pause();
      });
      document.querySelectorAll('.track-number').forEach(b => {
        if (b !== btn) b.textContent = b.dataset.number;
      });

      audio.play();
      btn.textContent = '❙❙';
    } else {
      audio.pause();
      btn.textContent = btn.dataset.number;
    }
  });
});

// reset the button back to its number when the track finishes
document.querySelectorAll('.track-audio').forEach(audio => {
  audio.addEventListener('ended', () => {
    const btn = audio.closest('.track-item').querySelector('.track-number');
    btn.textContent = btn.dataset.number;
  });
});