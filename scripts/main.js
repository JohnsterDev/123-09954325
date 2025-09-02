// ===== FUNÇÕES PRINCIPAIS =====

// Função para rolar suavemente para uma seção
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Função para copiar chave PIX
function copyPixKey() {
    const pixKey = document.getElementById('pixKey').textContent;
    copyToClipboard(pixKey, 'Chave PIX copiada com sucesso!');
}

// Função para copiar código PIX
function copyPixCode() {
    const pixCode = document.getElementById('pixCode').value;
    copyToClipboard(pixCode, 'Código PIX copiado com sucesso!');
}

// Função genérica para copiar para área de transferência
function copyToClipboard(text, successMessage) {
    if (navigator.clipboard && window.isSecureContext) {
        // Método moderno para HTTPS
        navigator.clipboard.writeText(text).then(() => {
            showNotification(successMessage, 'success');
        }).catch(() => {
            fallbackCopyTextToClipboard(text, successMessage);
        });
    } else {
        // Fallback para HTTP ou navegadores antigos
        fallbackCopyTextToClipboard(text, successMessage);
    }
}

// Fallback para copiar texto
function fallbackCopyTextToClipboard(text, successMessage) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showNotification(successMessage, 'success');
        } else {
            showNotification('Erro ao copiar. Tente selecionar e copiar manualmente.', 'error');
        }
    } catch (err) {
        showNotification('Erro ao copiar. Tente selecionar e copiar manualmente.', 'error');
    }
    
    document.body.removeChild(textArea);
}

// Função para mostrar notificações
function showNotification(message, type = 'info') {
    // Remove notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Cria nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Adiciona estilos inline para garantir funcionamento
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Anima entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Função para alternar FAQ
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = element.querySelector('i');
    
    if (answer.classList.contains('active')) {
        answer.classList.remove('active');
        icon.style.transform = 'rotate(0deg)';
    } else {
        // Fecha todas as outras respostas
        document.querySelectorAll('.faq-answer').forEach(ans => {
            ans.classList.remove('active');
        });
        document.querySelectorAll('.faq-question i').forEach(ic => {
            ic.style.transform = 'rotate(0deg)';
        });
        
        // Abre a resposta clicada
        answer.classList.add('active');
        icon.style.transform = 'rotate(180deg)';
    }
}

// Função para atualizar barra de progresso
function updateProgressBar(current, target) {
    const percentage = (current / target) * 100;
    const progressFill = document.querySelector('.progress-fill');
    const currentAmount = document.querySelector('.current');
    const progressPercentage = document.querySelector('.progress-percentage');
    
    if (progressFill && currentAmount && progressPercentage) {
        // Atualiza valores
        currentAmount.textContent = formatCurrency(current);
        progressFill.style.width = `${percentage}%`;
        progressPercentage.textContent = `${percentage.toFixed(1)}% da meta atingida`;
        
        // Adiciona animação
        progressFill.style.transition = 'width 1s ease';
    }
}

// Função para formatar moeda
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Função para animar elementos ao entrar na viewport
function animateOnScroll() {
    const elements = document.querySelectorAll('.donation-method, .update-item, .faq-item, .contact-method');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('fade-in-up');
        }
    });
}

// Função para header transparente no scroll
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
}

// Função para validar formulário de contato (se implementado)
function validateContactForm(formData) {
    const errors = [];
    
    if (!formData.get('name') || formData.get('name').trim().length < 2) {
        errors.push('Nome deve ter pelo menos 2 caracteres');
    }
    
    if (!formData.get('email') || !isValidEmail(formData.get('email'))) {
        errors.push('E-mail inválido');
    }
    
    if (!formData.get('message') || formData.get('message').trim().length < 10) {
        errors.push('Mensagem deve ter pelo menos 10 caracteres');
    }
    
    return errors;
}

// Função para validar e-mail
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Função para compartilhar nas redes sociais
function shareOnSocial(platform, url, text) {
    const shareUrls = {
        whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
}

// Função para mostrar contador de doações (exemplo)
function showDonationCounter() {
    const counter = document.createElement('div');
    counter.className = 'donation-counter';
    counter.innerHTML = `
        <div class="counter-content">
            <i class="fas fa-users"></i>
            <span>Já recebemos <strong id="donationCount">0</strong> doações!</span>
        </div>
    `;
    
    counter.style.cssText = `
        position: fixed;
        top: 100px;
        left: 20px;
        background: var(--primary-green);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: var(--shadow-medium);
        z-index: 999;
        transform: translateX(-400px);
        transition: transform 0.3s ease;
        max-width: 250px;
    `;
    
    document.body.appendChild(counter);
    
    // Anima entrada
    setTimeout(() => {
        counter.style.transform = 'translateX(0)';
    }, 1000);
    
    // Simula contador de doações
    let count = 0;
    const countElement = document.getElementById('donationCount');
    
    const interval = setInterval(() => {
        count++;
        if (countElement) {
            countElement.textContent = count;
        }
        if (count >= 47) { // Número exemplo
            clearInterval(interval);
        }
    }, 2000);
}

// ===== EVENT LISTENERS =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('Site Ajude Dona Maria carregado com sucesso!');
    
    // Inicializa funcionalidades
    initializeApp();
    
    // Event listeners
    window.addEventListener('scroll', () => {
        handleHeaderScroll();
        animateOnScroll();
    });
    
    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Event listener para vídeo placeholder
    const videoPlaceholder = document.querySelector('.video-placeholder');
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', function() {
            showNotification('Vídeo será adicionado em breve!', 'info');
        });
    }
    
    // Event listener para botões de compartilhamento
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList.contains('whatsapp') ? 'whatsapp' :
                           this.classList.contains('facebook') ? 'facebook' :
                           this.classList.contains('twitter') ? 'twitter' : 'linkedin';
            
            shareOnSocial(platform, window.location.href, 'Ajude Dona Maria - Campanha de Solidariedade');
        });
    });
});

// ===== INICIALIZAÇÃO =====

function initializeApp() {
    // Adiciona classe para animações CSS
    document.body.classList.add('loaded');
    
    // Inicializa contador de doações (opcional)
    setTimeout(() => {
        showDonationCounter();
    }, 2000);
    
    // Adiciona efeito de parallax sutil no hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Inicializa tooltips para botões de cópia
    initializeTooltips();
    
    // Adiciona efeito de hover nos cards
    addHoverEffects();
}

// Função para inicializar tooltips
function initializeTooltips() {
    const copyButtons = document.querySelectorAll('.btn-copy');
    
    copyButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = 'Clique para copiar';
            tooltip.style.cssText = `
                position: absolute;
                background: var(--text-dark);
                color: white;
                padding: 0.5rem;
                border-radius: 5px;
                font-size: 0.8rem;
                white-space: nowrap;
                z-index: 1000;
                top: -40px;
                left: 50%;
                transform: translateX(-50%);
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            this.appendChild(tooltip);
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 100);
        });
        
        button.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Função para adicionar efeitos de hover
function addHoverEffects() {
    const cards = document.querySelectorAll('.donation-method, .contact-method, .update-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== FUNÇÕES DE UTILIDADE =====

// Função para debounce (otimização de performance)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Função para throttle (otimização de performance)
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Aplica throttle ao scroll para melhor performance
const throttledScrollHandler = throttle(() => {
    handleHeaderScroll();
    animateOnScroll();
}, 100);

window.addEventListener('scroll', throttledScrollHandler);

// ===== CONFIGURAÇÕES GLOBAIS =====

// Configurações da campanha (pode ser movido para um arquivo de configuração)
window.campaignConfig = {
    name: 'Ajude Dona Maria',
    target: 50000,
    current: 15000,
    pixKey: '123.456.789-00',
    pixCode: '00020126580014br.gov.bcb.pix013612345678901234567890520400005303986540510.005802BR5913Dona Maria6008Araguari62070503***6304ABCD',
    whatsapp: '5534999999999',
    email: 'contato@ajudemaria.com.br',
    location: 'Araguari, MG',
    accidentDate: '20/08/2025'
};

// Função para atualizar dados da campanha dinamicamente
function updateCampaignData() {
    const config = window.campaignConfig;
    
    // Atualiza valores na página
    updateProgressBar(config.current, config.target);
    
    // Atualiza chave PIX
    const pixKeyElement = document.getElementById('pixKey');
    if (pixKeyElement) {
        pixKeyElement.textContent = config.pixKey;
    }
    
    // Atualiza código PIX
    const pixCodeElement = document.getElementById('pixCode');
    if (pixCodeElement) {
        pixCodeElement.value = config.pixCode;
    }
}

// Chama função de atualização quando a página carrega
document.addEventListener('DOMContentLoaded', updateCampaignData);

// ===== EXPORTAÇÃO DE FUNÇÕES PARA USO GLOBAL =====

// Torna funções disponíveis globalmente para uso no HTML
window.scrollToSection = scrollToSection;
window.copyPixKey = copyPixKey;
window.copyPixCode = copyPixCode;
window.toggleFaq = toggleFaq;
window.shareOnSocial = shareOnSocial;
