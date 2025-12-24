document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});


document.querySelectorAll('.read-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert("Full blog feature coming soon 🚀");
  });
});

