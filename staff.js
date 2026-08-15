document.addEventListener('DOMContentLoaded', function() {
    const seeMoreBtn = document.getElementById('seeMoreBtn');
    const showLessBtn = document.getElementById('showLessBtn');
    const hiddenBoxes = document.querySelectorAll('.box.hidden');
  
    seeMoreBtn.addEventListener('click', function() {
      hiddenBoxes.forEach(box => {
        box.classList.remove('hidden');
        setTimeout(() => {
          box.style.opacity = '1';
          box.style.height = 'auto';
        }, 50);
      });
      seeMoreBtn.classList.add('hidden');
      showLessBtn.classList.remove('hidden');
    });
  
    showLessBtn.addEventListener('click', function() {
      hiddenBoxes.forEach(box => {
        box.style.opacity = '0';
        box.style.height = '0';
        setTimeout(() => {
          box.classList.add('hidden');
        }, 500);
      });
      showLessBtn.classList.add('hidden');
      seeMoreBtn.classList.remove('hidden');
    });
  });
  