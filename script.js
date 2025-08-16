/* alert("hello") */

function toggleMenu(){
    const menu = document.querySelector(".menu-links")
    const icons = document.querySelector(".hamburger-icon")

    menu.classList.toggle("open");
    icons.classList.toggle("open");
}



document.addEventListener("DOMContentLoaded", function() {
  const aboutLink = document.querySelector('a[href="#about"]');

  aboutLink.addEventListener('click', function(event) {
      event.preventDefault(); // Prevent default behavior of anchor tag

      const aboutSection = document.getElementById('about');
      aboutSection.scrollIntoView({ behavior: 'smooth' });

      // Remove and then re-add the CSS class to trigger the animation
      aboutSection.classList.remove('child');
      setTimeout(() => {
          aboutSection.classList.add('child');
      }, 50); // You can adjust the timeout value as needed
  });
});


