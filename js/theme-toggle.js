/**
 * Theme Toggle - Sistema de dark/light mode
 * Gerencia a alternância de temas com persistência em localStorage
 */

// Função para inicializar o tema baseado na preferência salva ou sistema
function initTheme() {
  // Tenta recuperar tema salvo do localStorage
  const savedTheme = localStorage.getItem('theme');
  
  // Se tem tema salvo, usa
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    return;
  }
  
  // Caso contrário, usa preferência do sistema (dark ou light)
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const defaultTheme = systemPrefersDark ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', defaultTheme);
  updateThemeIcon(defaultTheme);
}

// Função para atualizar o ícone do botão
function updateThemeIcon(theme) {
  const themeIcon = document.querySelector('.theme-icon');
  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// Função para alternar tema
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  // Aplica novo tema
  html.setAttribute('data-theme', newTheme);
  
  // Salva preferência no localStorage
  localStorage.setItem('theme', newTheme);
  
  // Atualiza ícone
  updateThemeIcon(newTheme);
}

// Adiciona event listener ao botão de toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('theme-toggle');
  if (toggleButton) {
    toggleButton.addEventListener('click', toggleTheme);
  }
  
  // Monitora mudanças de preferência do sistema
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Só muda automaticamente se não houver preferência salva
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      updateThemeIcon(newTheme);
    }
  });
});

// Inicializa tema no carregamento
initTheme();
