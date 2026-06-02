const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const projectCards = document.querySelectorAll('.portfolio-card');
const modal = document.querySelector('.project-modal');
const modalContent = document.querySelector('.modal-content');
const modalClose = document.querySelector('.modal-close');

if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const hidden = mobileMenu.hasAttribute('hidden');
    mobileMenu.toggleAttribute('hidden', !hidden);
  });
}

const projects = {
  'project-1': {
    title: 'Tourism Booking Web App',
    description: 'A tourism booking web application with intuitive package selection, calendar booking, and secure card payment. The experience was designed for tourists to choose dates, attractions, and complete checkout with ease.',
  },
  'project-2': {
    title: 'Bitcoin Generator App',
    description: 'A cybersecurity-driven app built for a cryptocurrency exchange. It generated printable QR codes for secure Bitcoin distribution and was designed for users to scan and redeem funds quickly within the partner wallet.',
  },
};

const openModal = (projectId) => {
  const project = projects[projectId];
  if (!project || !modal) return;

  modalContent.innerHTML = `
    <h2>${project.title}</h2>
    <p>${project.description}</p>
    <p><strong>Role:</strong> Visual design, interface concept, and user flow.</p>
    <p><strong>Outcome:</strong> A polished, client-ready concept built for storytelling and clarity.</p>
  `;
  modal.removeAttribute('hidden');
};

const closeModal = () => {
  if (!modal) return;
  modal.setAttribute('hidden', '');
  modalContent.innerHTML = '';
};

projectCards.forEach((card) => {
  card.addEventListener('click', () => {
    openModal(card.dataset.project);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}
