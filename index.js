let joinbtn=document.getElementById("joinbtn");
joinbtn.addEventListener('click',()=>{
    window.location.href="form.html";
});

const navLinks = document.querySelectorAll('.navbar a');
  const label = document.getElementById('label');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      // Remove active class from all links
      navLinks.forEach(l => l.classList.remove('active'));

      // Add active class to clicked link
      link.classList.add('active');

      // Update label text below nav
      label.textContent = link.dataset.label;

      // Show label with fade-in
      label.classList.add('visible');
    });
});

