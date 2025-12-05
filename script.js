document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        once: true,
        duration: 800
    });
    
    const toggleButtons = document.querySelectorAll('.details-toggle');
    const modal = document.getElementById('profile-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalBody = document.querySelector('.modal-body');

    const openModal = (memberData) => {
        // --- MODAL IMAGE SOURCE IS NOW memberData.imgSrc ---
        modalBody.innerHTML = `
            <img src="${memberData.imgSrc}" alt="${memberData.name} Photo" class="modal-profile-img">
            <h3>${memberData.name}</h3>
            <h4>${memberData.specialization}</h4>
            <p class="quote">"${memberData.quote}"</p>
            <p class="bio">${memberData.bio}</p>
        `;

        let portfolioAnchor = '';
        
        switch (memberData.specialization.toLowerCase().trim()) {
            case '2d animator':
            case '2d animation & design':
                portfolioAnchor = '#section-2d';
                break;
            case '3d modeler':
            case '3d modeling & production':
                portfolioAnchor = '#section-3d';
                break;
            case 'web developer':
            case 'ux/ui designer':
            case 'web & interactive media':
            case 'photography & visual artist':
                portfolioAnchor = '#section-web';
                break;
            default:
                portfolioAnchor = ''; 
        }

        document.querySelector('.portfolio-link').href = `gallery.html${portfolioAnchor}`;

        const memberName = memberData.id.split('-')[0];
        document.querySelector('.contact-link').href = `mailto:${memberName}@mma.edu`;
        
        modal.classList.add('active');
    };

    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
        }, 300); 
    };

    toggleButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const memberCard = e.target.closest('.team-member');

            const imgSrc = memberCard.querySelector('img').src; 

            const memberData = {
                id: memberCard.dataset.member,
                name: memberCard.querySelector('h3').textContent.replace(/\*\*/g, ''),
                specialization: memberCard.dataset.specialization,
                quote: memberCard.dataset.quote,
                bio: memberCard.dataset.bio,
                imgSrc: imgSrc 
            };
            
            openModal(memberData);
        });
    });

    modalClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
        const backToTopBtn = document.getElementById('back-to-top-btn');

window.onscroll = function() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        backToTopBtn.style.display = "flex"; 
    } else {
        backToTopBtn.style.display = "none";
    }
};

backToTopBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}); 
    });
});