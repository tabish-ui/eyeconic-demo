const images = document.querySelectorAll("img");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
},{ threshold: 0.2 });

images.forEach(img => {
  img.style.opacity = 0;
  img.style.transform = "translateY(30px)";
  img.style.transition = "0.6s ease";
  observer.observe(img);
});