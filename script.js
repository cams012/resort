function bookNow() {
  // Add your booking logic here
  alert("Booking process started!");
  
  // Example: Redirect to a booking form page
  window.location.href = "book.html";
}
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



document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById("roomModal");
  const span = document.getElementsByClassName("close")[0];
  const detailsButtons = document.querySelectorAll('.details-btn');

  detailsButtons.forEach(button => {
    button.addEventListener('click', function() {
      const title = this.getAttribute('data-title');
      const description = this.getAttribute('data-description');
      const price = this.getAttribute('data-price');
      const amenities = JSON.parse(this.getAttribute('data-amenities'));
      const image = this.getAttribute('data-image');

      document.getElementById('modalTitle').innerText = title;
      document.getElementById('modalDescription').innerText = description;
      document.getElementById('modalPrice').innerText = price;
      document.getElementById('modalImage').src = image;

      const amenitiesList = document.getElementById('modalAmenities');
      amenitiesList.innerHTML = '';
      amenities.forEach(amenity => {
        const li = document.createElement('li');
        li.innerText = amenity;
        amenitiesList.appendChild(li);
      });

      modal.style.display = "block";
    });
  });

  span.onclick = function() {
    modal.style.display = "none";
  }

  window.onclick = function(event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }
});

document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById("roomModal");
  const modalContent = modal.querySelector('.modal-content');
  const modalImageSlider = document.getElementById('modalImageSlider');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalPrice = document.getElementById('modalPrice');
  const modalAmenities = document.getElementById('modalAmenities');

  let currentImageIndex = 0;
  let modalImages = [];

  function openModal(roomData) {
    const { title, description, price, amenities, images } = roomData;

    modalTitle.innerText = title;
    modalDescription.innerText = description;
    modalPrice.innerText = price;

    modalAmenities.innerHTML = '';
    amenities.forEach(amenity => {
      const li = document.createElement('li');
      li.innerText = amenity;
      modalAmenities.appendChild(li);
    });

    modalImages = images;
    currentImageIndex = 0;
    updateModalImage();

    modal.style.display = "block";
    setTimeout(() => {
      modalContent.style.opacity = 1;
      modalContent.style.transform = "translateY(0)";
    }, 50); // Delay added for animation to work properly
  }

  function updateModalImage() {
    modalImageSlider.innerHTML = '';
    const totalImages = Math.min(modalImages.length, 5); // Ensure max 5 images
    for (let i = 0; i < totalImages; i++) {
      const img = document.createElement('img');
      img.src = modalImages[i];
      img.alt = `Room ${i + 1}`;
      img.className = 'modal-image'; // Added class for styling purposes
      img.style.opacity = i === currentImageIndex ? 1 : 0; // Show current image, hide others with opacity
      modalImageSlider.appendChild(img);
    }
  }

  function changeModalImage(direction) {
    const newIndex = currentImageIndex + direction;
    if (newIndex >= 0 && newIndex < modalImages.length) {
      currentImageIndex = newIndex;
      updateModalImage();
    }
  }

  function closeModal() {
    modalContent.style.opacity = 0;
    modalContent.style.transform = "translateY(-50px)";
    setTimeout(() => {
      modal.style.display = "none";
    }, 300); // Delay added for animation to work properly
  }

  // Attach event listener to close modal when clicking outside of it
  window.onclick = function(event) {
    if (event.target == modal) {
      closeModal();
    }
  };

  // Attach event listener to details buttons
  const detailsButtons = document.querySelectorAll('.details-btn');
  detailsButtons.forEach(button => {
    button.addEventListener('click', function() {
      const roomData = {
        title: this.dataset.title,
        description: this.dataset.description,
        price: this.dataset.price,
        amenities: JSON.parse(this.dataset.amenities),
        images: JSON.parse(this.dataset.images)
      };
      openModal(roomData);
    });
  });

  // Attach event listeners to modal navigation arrows
  const modalPrev = document.querySelector('.modal-prev');
  const modalNext = document.querySelector('.modal-next');
  modalPrev.addEventListener('click', () => changeModalImage(-1));
  modalNext.addEventListener('click', () => changeModalImage(1));
});


