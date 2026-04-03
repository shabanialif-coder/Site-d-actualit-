document.addEventListener('DOMContentLoaded', () => {
    // Animation simple au chargement
    const articles = document.querySelectorAll('.mini-card, .archive-item');
    
    articles.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease-out';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Formulaire de contact
    const form = document.querySelector('.contact-form-magazine');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Message envoyé ! Alif Chabani vous répondra bientôt au 977782330.");
        });
    }
});