// Select the elements
const modal = document.getElementById('my-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');

// Function to open the modal
openModalBtn.addEventListener('click', () => {
  modal.showModal(); // Opens the modal and the backdrop
});

// Function to close the modal
closeModalBtn.addEventListener('click', () => {
  modal.close(); // Closes the modal
});
