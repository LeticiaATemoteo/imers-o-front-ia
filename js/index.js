// Capturar todos os perfis e adicionar event listeners
document.addEventListener('DOMContentLoaded', () => {
    const profiles = document.querySelectorAll('.profile');

    profiles.forEach(profile => {
        profile.addEventListener('click', (event) => {
            // Prevenir o comportamento padrão apenas do clique no perfil
            event.preventDefault();
            
            // Obter nome e imagem do perfil
            const figcaption = profile.querySelector('figcaption');
            const img = profile.querySelector('img');
            
            if (figcaption && img) {
                const nomePerfil = figcaption.textContent;
                const imagemPerfil = img.src;
                
                // Salvar no localStorage
                localStorage.setItem('perfilAtivoNome', nomePerfil);
                localStorage.setItem('perfilAtivoImagem', imagemPerfil);
                
                // Redirecionar para o catálogo
                window.location.href = 'catalogo/catalogo.html';
            }
        });
    });
});
