// ===== CONFIGURAÇÃO DA CAMPANHA =====
// Edite este arquivo para personalizar sua campanha

window.campaignConfig = {
    // ===== INFORMAÇÕES BÁSICAS =====
    name: 'Ajude Dona Maria',
    tagline: 'Campanha de Solidariedade',
    description: 'Uma idosa de 70 anos vítima de um trágico acidente em Araguari precisa da sua ajuda para se recuperar e reconstruir sua casa.',
    
    // ===== METAS FINANCEIRAS =====
    target: 50000,          // Meta em reais
    current: 15000,          // Valor atual arrecadado
    currency: 'BRL',         // Moeda (BRL, USD, EUR)
    
    // ===== INFORMAÇÕES PIX =====
    pix: {
        key: '123.456.789-00',           // Chave PIX (CPF, CNPJ, telefone, e-mail)
        keyType: 'CPF',                  // Tipo da chave (CPF, CNPJ, PHONE, EMAIL)
        keyLabel: 'CPF',                 // Rótulo da chave para exibição
        code: '00020126580014br.gov.bcb.pix013612345678901234567890520400005303986540510.005802BR5913Dona Maria6008Araguari62070503***6304ABCD', // Código PIX completo
        qrCodeImage: './assets/images/qr-code-placeholder.png' // Caminho para imagem do QR Code
    },
    
    // ===== INFORMAÇÕES BANCÁRIAS =====
    bank: {
        name: 'Banco do Brasil',
        agency: '1234-5',
        account: '12345-6',
        type: 'Conta Corrente',
        beneficiary: 'Maria da Silva',
        cpf: '123.456.789-00'
    },
    
    // ===== INFORMAÇÕES DE CONTATO =====
    contact: {
        whatsapp: '5534999999999',
        email: 'contato@ajudemaria.com.br',
        phone: '(34) 99999-9999',
        address: 'Araguari, Triângulo Mineiro, MG'
    },
    
    // ===== DETALHES DO ACIDENTE =====
    accident: {
        date: '20/08/2025',
        location: 'Zona rural de Araguari, Triângulo Mineiro',
        description: 'Caminhão desgovernado atingiu a casa, causando desabamento e soterramento da idosa',
        injuries: [
            'Traumatismo craniano leve',
            'Escoriações',
            'Laceração na perna esquerda'
        ],
        needs: [
            'Tratamento médico e fisioterapia',
            'Reconstrução da casa',
            'Alimentação e necessidades básicas',
            'Medicamentos e cuidados especiais'
        ]
    },
    
    // ===== REDES SOCIAIS =====
    social: {
        whatsapp: true,
        facebook: true,
        twitter: true,
        linkedin: true,
        instagram: false, // Adicione se tiver Instagram
        youtube: false    // Adicione se tiver canal no YouTube
    },
    
    // ===== CONFIGURAÇÕES VISUAIS =====
    theme: {
        primaryColor: '#4CAF50',    // Cor verde principal
        secondaryColor: '#2196F3',  // Cor azul secundária
        accentColor: '#2E7D32',     // Cor verde escuro
        backgroundColor: '#ffffff',  // Cor de fundo
        textColor: '#333333'        // Cor do texto principal
    },
    
    // ===== CONFIGURAÇÕES DE COMPARTILHAMENTO =====
    sharing: {
        title: 'Ajude Dona Maria - Campanha de Solidariedade',
        description: 'Dona Maria, 70 anos, vítima de acidente em Araguari, precisa da sua ajuda para se recuperar e reconstruir sua casa.',
        image: './assets/images/og-image.jpg',
        url: 'https://ajudemaria.com.br'
    },
    
    // ===== ATUALIZAÇÕES DA CAMPANHA =====
    updates: [
        {
            date: '25/08/2025',
            title: 'Dona Maria está se recuperando bem!',
            content: 'Após os primeiros dias de tratamento, Dona Maria está respondendo bem aos medicamentos. Os médicos estão otimistas com sua recuperação. Obrigado a todos que já contribuíram!',
            type: 'positive'
        },
        {
            date: '22/08/2025',
            title: 'Campanha iniciada com sucesso',
            content: 'Iniciamos a campanha para ajudar Dona Maria. Já recebemos as primeiras doações e agradecemos a solidariedade de todos. Vamos juntos fazer a diferença!',
            type: 'info'
        }
    ],
    
    // ===== PERGUNTAS FREQUENTES =====
    faq: [
        {
            question: 'Como posso ter certeza de que minha doação será usada corretamente?',
            answer: 'Todas as doações são direcionadas diretamente para a conta bancária de Dona Maria ou sua família. Publicamos atualizações regulares sobre o uso dos recursos e o progresso da recuperação.'
        },
        {
            question: 'Posso doar qualquer valor?',
            answer: 'Sim! Qualquer valor é bem-vindo e faz diferença. Desde R$ 5,00 até valores maiores, cada doação contribui para a recuperação de Dona Maria.'
        },
        {
            question: 'Como posso acompanhar o progresso da campanha?',
            answer: 'Acompanhe nossa barra de progresso no topo da página e as atualizações na seção "Atualizações da Campanha". Também compartilhamos novidades em nossas redes sociais.'
        }
    ],
    
    // ===== CONFIGURAÇÕES TÉCNICAS =====
    technical: {
        enableNotifications: true,      // Ativar notificações de cópia
        enableAnimations: true,         // Ativar animações CSS
        enableParallax: true,          // Ativar efeito parallax no hero
        enableDonationCounter: true,   // Ativar contador de doações
        enableSocialSharing: true,     // Ativar compartilhamento social
        enableWhatsAppButton: true     // Ativar botão WhatsApp flutuante
    }
};

// ===== FUNÇÕES DE CONFIGURAÇÃO =====

// Função para atualizar todos os elementos da página com base na configuração
function updatePageFromConfig() {
    const config = window.campaignConfig;
    
    // Atualiza título da página
    document.title = `${config.name} - ${config.tagline}`;
    
    // Atualiza meta tags
    updateMetaTags();
    
    // Atualiza conteúdo da página
    updatePageContent();
    
    // Atualiza barra de progresso
    updateProgressBar(config.current, config.target);
    
    // Atualiza informações PIX
    updatePixInfo();
    
    // Atualiza informações bancárias
    updateBankInfo();
    
    // Atualiza seção de atualizações
    updateCampaignUpdates();
    
    // Atualiza FAQ
    updateFAQ();
    
    // Atualiza informações de contato
    updateContactInfo();
}

// Função para atualizar meta tags
function updateMetaTags() {
    const config = window.campaignConfig;
    
    // Atualiza meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute('content', config.description);
    }
    
    // Atualiza Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
        ogTitle.setAttribute('content', config.sharing.title);
    }
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
        ogDescription.setAttribute('content', config.sharing.description);
    }
    
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
        ogImage.setAttribute('content', config.sharing.image);
    }
    
    // Atualiza Twitter
    const twitterTitle = document.querySelector('meta[property="twitter:title"]');
    if (twitterTitle) {
        twitterTitle.setAttribute('content', config.sharing.title);
    }
    
    const twitterDescription = document.querySelector('meta[property="twitter:description"]');
    if (twitterDescription) {
        twitterDescription.setAttribute('content', config.sharing.description);
    }
    
    const twitterImage = document.querySelector('meta[property="twitter:image"]');
    if (twitterImage) {
        twitterImage.setAttribute('content', config.sharing.image);
    }
}

// Função para atualizar conteúdo da página
function updatePageContent() {
    const config = window.campaignConfig;
    
    // Atualiza logo
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.textContent = config.name;
    }
    
    // Atualiza título do hero
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.textContent = `Ajude ${config.name.split(' ').pop()} a se Recuperar`;
    }
    
    // Atualiza subtítulo do hero
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.textContent = config.description;
    }
    
    // Atualiza título da seção sobre
    const aboutTitle = document.querySelector('.about .section-title');
    if (aboutTitle) {
        aboutTitle.textContent = `A História de ${config.name.split(' ').pop()}`;
    }
}

// Função para atualizar informações PIX
function updatePixInfo() {
    const config = window.campaignConfig;
    
    // Atualiza chave PIX
    const pixKey = document.getElementById('pixKey');
    if (pixKey) {
        pixKey.textContent = config.pix.key;
    }
    
    // Atualiza código PIX
    const pixCode = document.getElementById('pixCode');
    if (pixCode) {
        pixCode.value = config.pix.code;
    }
    
    // Atualiza QR Code
    const qrImage = document.querySelector('.qr-image');
    if (qrImage) {
        qrImage.src = config.pix.qrCodeImage;
        qrImage.alt = `QR Code PIX - ${config.pix.keyLabel}`;
    }
}

// Função para atualizar informações bancárias
function updateBankInfo() {
    const config = window.campaignConfig;
    
    const bankDetails = document.querySelector('.bank-details');
    if (bankDetails) {
        bankDetails.innerHTML = `
            <p><strong>Banco:</strong> ${config.bank.name}</p>
            <p><strong>Agência:</strong> ${config.bank.agency}</p>
            <p><strong>Conta:</strong> ${config.bank.account}</p>
            <p><strong>Tipo:</strong> ${config.bank.type}</p>
            <p><strong>Favorecido:</strong> ${config.bank.beneficiary}</p>
            <p><strong>CPF:</strong> ${config.bank.cpf}</p>
        `;
    }
}

// Função para atualizar atualizações da campanha
function updateCampaignUpdates() {
    const config = window.campaignConfig;
    
    const updatesContainer = document.querySelector('.updates-timeline');
    if (updatesContainer && config.updates) {
        updatesContainer.innerHTML = config.updates.map(update => `
            <div class="update-item">
                <div class="update-date">${update.date}</div>
                <div class="update-content">
                    <h3>${update.title}</h3>
                    <p>${update.content}</p>
                </div>
            </div>
        `).join('');
    }
}

// Função para atualizar FAQ
function updateFAQ() {
    const config = window.campaignConfig;
    
    const faqContainer = document.querySelector('.faq-list');
    if (faqContainer && config.faq) {
        faqContainer.innerHTML = config.faq.map((item, index) => `
            <div class="faq-item">
                <div class="faq-question" onclick="toggleFaq(this)">
                    <span>${item.question}</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer">
                    <p>${item.answer}</p>
                </div>
            </div>
        `).join('');
    }
}

// Função para atualizar informações de contato
function updateContactInfo() {
    const config = window.campaignConfig;
    
    // Atualiza WhatsApp
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.href = link.href.replace(/5534999999999/g, config.contact.whatsapp);
    });
    
    // Atualiza e-mail
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.href = `mailto:${config.contact.email}`;
    });
}

// ===== INICIALIZAÇÃO =====

// Atualiza a página quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    if (window.campaignConfig) {
        updatePageFromConfig();
    }
});

// Exporta funções para uso global
window.updatePageFromConfig = updatePageFromConfig;
window.updateMetaTags = updateMetaTags;
window.updatePageContent = updatePageContent;
window.updatePixInfo = updatePixInfo;
window.updateBankInfo = updateBankInfo;
window.updateCampaignUpdates = updateCampaignUpdates;
window.updateFAQ = updateFAQ;
window.updateContactInfo = updateContactInfo;
