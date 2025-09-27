// ================================
// Theme Toggle (Light / Dark Mode)
// ================================
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

// Load saved theme from localStorage
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
});

// ================================
// Navbar Scroll Effect
// ================================
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("shadow-lg", "bg-opacity-95");
  } else {
    header.classList.remove("shadow-lg", "bg-opacity-95");
  }
});

// ================================
// Smooth Scroll for Navigation
// ================================
document.querySelectorAll("header nav a").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ================================
// Hero Gradient Animation
// ================================
const heroBox = document.querySelector("#intro div");
let hue = 200;
setInterval(() => {
  hue = (hue + 1) % 360;
  heroBox.style.background = `linear-gradient(90deg, hsl(${hue}, 80%, 40%), hsl(${(hue + 40) % 360}, 80%, 50%))`;
}, 100);

// ================================
// Back to Top Button
// ================================
const backToTop = document.createElement("button");
backToTop.textContent = "⬆️";
backToTop.id = "backToTop";
backToTop.style.position = "fixed";
backToTop.style.bottom = "20px";
backToTop.style.right = "20px";
backToTop.style.padding = "10px 15px";
backToTop.style.borderRadius = "50%";
backToTop.style.border = "none";
backToTop.style.background = "#007bff";
backToTop.style.color = "white";
backToTop.style.fontSize = "18px";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
document.body.appendChild(backToTop);

// Show/Hide button on scroll
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
});

// Scroll to top on click
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ================================
// Section Fade-in Animation on Scroll
// ================================
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach(section => observer.observe(section));



const siteName = document.getElementById('siteName');
    const texts = ['Nayagarh!', 'नयागढ़!', 'ଆମ ନୟାଗଡ଼!']; // English, Hindi, Odia (Ama Nayagarh)
    let index = 0;

    setInterval(() => {
      // Update index
      index = (index + 1) % texts.length;

      // Add up-down animation
      siteName.classList.add('animate-updown');

      // Change text after short delay (half animation duration)
      setTimeout(() => {
        siteName.textContent = texts[index];
      }, 300);

      // Remove animation class after animation ends
      setTimeout(() => {
        siteName.classList.remove('animate-updown');
      }, 600);

    }, 2000); // 2 seconds
  // pichar
  
  const ctx = document.getElementById('tourismChart').getContext('2d');
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Temples', 'Nature & Wildlife', 'Festivals', 'Food & Culture'],
      datasets: [{
        label: 'Tourism Share',
        data: [40, 25, 20, 15], // Example values
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".stat-number");
  const speed = 150; // smaller = faster

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const updateCount = () => {
        const count = +counter.innerText.replace(/[^0-9]/g, "") || 0;
        const increment = Math.ceil(target / speed);

        if (count < target) {
          counter.innerText = count + increment;
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target.toLocaleString();
          if(counter.dataset.target === "100") counter.innerText = "A+"; // keep A+
        }
      };
      updateCount();
    });
  };

  // Trigger animation on scroll
  const section = document.querySelector(".community");
  let started = false;
  window.addEventListener("scroll", () => {
    const sectionPos = section.getBoundingClientRect().top;
    const screenPos = window.innerHeight;

    if(sectionPos < screenPos && !started) {
      animateCounters();
      started = true;
    }
  });
});
    document.addEventListener("DOMContentLoaded", () => {
      const counters = document.querySelectorAll(".stat-number[data-count]");
      
      counters.forEach(counter => {
        let target = +counter.getAttribute("data-count");
        let duration = 2000; // total time in ms
        let step = Math.ceil(target / (duration / 16)); // ~60fps

        let current = 0;
        function updateCounter() {
          current += step;
          if (current < target) {
            counter.textContent = current.toLocaleString();
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString();
          }
        }
        updateCounter();
      });
    });
  


