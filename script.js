let currentPage = 1;
const totalPages = 4;

function goToPage(pageNumber) {
    if (pageNumber < 1 || pageNumber > totalPages) return;

    // Detecta se é dispositivo móvel (largura de tela menor que 600px)
    const isMobile = window.innerWidth <= 600;

    if (isMobile) {
        // Lógica simplificada e fluida para Celular (Sem rotações 3D complexas que quebram o layout)
        for (let i = 1; i <= totalPages; i++) {
            const page = document.getElementById(`page${i}`);
            if (i === pageNumber) {
                page.classList.add('active');
                page.style.display = 'block';
            } else {
                page.classList.remove('active');
                page.style.display = 'none';
            }
        }
    } else {
        // Lógica de Flipbook 3D para Computador/Tablet
        for (let i = 1; i <= totalPages; i++) {
            const page = document.getElementById(`page${i}`);
            
            if (i < pageNumber) {
                // Páginas anteriores viram para a esquerda (-180 graus)
                page.style.transform = "rotateY(-180deg)";
                page.style.zIndex = i;
            } else if (i === pageNumber) {
                // Página atual fica aberta (0 graus)
                page.style.transform = "rotateY(0deg)";
                page.style.zIndex = totalPages + 1;
                page.classList.add('active');
            } else {
                // Páginas futuras continuam fechadas do lado direito
                page.style.transform = "rotateY(0deg)";
                page.style.zIndex = totalPages - i;
                page.classList.remove('active');
            }
        }
    }

    currentPage = pageNumber;
    updateNavigationMenu(pageNumber);
}

// Atualiza o menu superior para marcar qual aba do livro está aberta
function updateNavigationMenu(activePage) {
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.getElementById(`btn-p${i}`);
        if (i === activePage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    }
}

// Garante que o ajuste de tela seja refeito se o usuário girar o celular
window.addEventListener('resize', () => {
    goToPage(currentPage);
});