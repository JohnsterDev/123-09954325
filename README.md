# 🚀 Site de Vakinha - Ajude Dona Maria

Um site moderno e responsivo para arrecadação de fundos, criado para ajudar Dona Maria, vítima de um trágico acidente em Araguari, MG.

## 📋 Sobre o Projeto

Este site foi desenvolvido para inspirar confiança e empatia, incentivando visitantes a contribuir e compartilhar a campanha. O design utiliza as cores verde, branco e azul conforme solicitado, transmitindo seriedade e esperança.

## ✨ Funcionalidades

- **Design Responsivo**: Otimizado para todos os dispositivos
- **Seção Hero**: Título impactante e botão de chamada para ação
- **Barra de Progresso**: Visualização clara da meta da campanha
- **Múltiplas Formas de Doação**: PIX e transferência bancária
- **QR Code PIX**: Para facilitar doações via celular
- **Botões de Cópia**: Para chave PIX e código PIX
- **Seção de Atualizações**: Timeline da campanha
- **FAQ Interativo**: Perguntas frequentes expansíveis
- **Compartilhamento Social**: WhatsApp, Facebook, Twitter, LinkedIn
- **Botão WhatsApp Flutuante**: Contato direto
- **Animações Suaves**: Experiência visual agradável

## 🎨 Design e Cores

### Paleta de Cores
- **Verde Primário**: #4CAF50 (botões e elementos de destaque)
- **Verde Escuro**: #2E7D32 (gradientes e hover)
- **Azul Primário**: #2196F3 (links e elementos secundários)
- **Branco**: #FFFFFF (fundos principais)
- **Cinza Claro**: #f8f9fa (fundos secundários)

### Tipografia
- **Títulos**: Montserrat (impactante e moderna)
- **Corpo**: Open Sans (legível e profissional)

## 🚀 Como Usar

### 1. Personalização do Conteúdo

#### Dados da Campanha
Edite o arquivo `scripts/main.js` na seção `window.campaignConfig`:

```javascript
window.campaignConfig = {
    name: 'Ajude Dona Maria',
    target: 50000,           // Meta em reais
    current: 15000,          // Valor atual arrecadado
    pixKey: '123.456.789-00', // Sua chave PIX real
    pixCode: 'SEU_CODIGO_PIX_AQUI', // Código PIX real
    whatsapp: '5534999999999', // Seu WhatsApp
    email: 'contato@ajudemaria.com.br', // Seu e-mail
    location: 'Araguari, MG',
    accidentDate: '20/08/2025'
};
```

#### Informações Bancárias
Edite o arquivo `index.html` na seção de transferência bancária:

```html
<div class="bank-details">
    <p><strong>Banco:</strong> Seu Banco</p>
    <p><strong>Agência:</strong> Sua Agência</p>
    <p><strong>Conta:</strong> Sua Conta</p>
    <p><strong>Tipo:</strong> Tipo de Conta</p>
    <p><strong>Favorecido:</strong> Nome do Favorecido</p>
    <p><strong>CPF:</strong> CPF do Favorecido</p>
</div>
```

### 2. Imagens e Mídia

#### QR Code PIX
- Substitua `assets/images/qr-code-placeholder.png` pela imagem real do QR Code
- Formato recomendado: PNG, 200x200 pixels
- Gere o QR Code no app do seu banco com as informações PIX

#### Imagem de Compartilhamento
- Substitua `assets/images/og-image.jpg` pela imagem da campanha
- Formato recomendado: JPG, 1200x630 pixels
- Deve ser atrativa para compartilhamento nas redes sociais

#### Favicon
- Substitua `assets/images/favicon.ico` pelo ícone da campanha
- Formato recomendado: ICO, múltiplos tamanhos (16x16, 32x32, 48x48)

### 3. Vídeo da Campanha
Edite a seção de vídeo no `index.html`:

```html
<div class="about-media">
    <iframe 
        width="100%" 
        height="315" 
        src="https://www.youtube.com/embed/SEU_VIDEO_ID"
        frameborder="0" 
        allowfullscreen>
    </iframe>
</div>
```

## 🌐 Hospedagem

### Opções Recomendadas

#### 1. GitHub Pages (Gratuito)
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/ajude-dona-maria.git

# Adicione os arquivos
git add .
git commit -m "Site de vakinha para Dona Maria"
git push origin main

# Ative GitHub Pages nas configurações do repositório
```

#### 2. Netlify (Gratuito)
- Arraste a pasta do projeto para o Netlify
- Configure o domínio personalizado se desejar

#### 3. Vercel (Gratuito)
- Conecte seu repositório GitHub
- Deploy automático a cada atualização

#### 4. Hospedagem Tradicional
- Faça upload dos arquivos via FTP
- Configure o servidor web (Apache/Nginx)

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🔧 Personalização Avançada

### Cores
Edite as variáveis CSS em `styles/main.css`:

```css
:root {
    --primary-green: #4CAF50;    /* Sua cor verde */
    --primary-blue: #2196F3;     /* Sua cor azul */
    /* ... outras cores */
}
```

### Animações
Personalize as animações no CSS:

```css
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

### Funcionalidades JavaScript
Adicione novas funcionalidades em `scripts/main.js`:

```javascript
// Exemplo: Nova função
function novaFuncionalidade() {
    console.log('Nova funcionalidade implementada!');
}
```

## 📊 Analytics e Monitoramento

### Google Analytics
Adicione o código de rastreamento no `<head>` do `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Meta Tags para SEO
As meta tags já estão configuradas para:
- Compartilhamento no Facebook (Open Graph)
- Compartilhamento no Twitter
- SEO básico
- Responsividade

## 🚨 Importante

### Segurança
- **NUNCA** exponha informações bancárias reais no código
- Use variáveis de ambiente para dados sensíveis em produção
- Valide todas as informações antes de publicar

### Dados Pessoais
- Obtenha consentimento para usar fotos e informações pessoais
- Respeite a LGPD e leis de proteção de dados
- Mantenha transparência sobre o uso dos fundos

### Atualizações
- Mantenha a barra de progresso atualizada
- Publique atualizações regulares da campanha
- Responda dúvidas e comentários rapidamente

## 📞 Suporte

Para dúvidas ou suporte:
- **E-mail**: contato@ajudemaria.com.br
- **WhatsApp**: (34) 99999-9999

## 📄 Licença

Este projeto é de uso livre para campanhas de solidariedade.

## 🙏 Agradecimentos

- Font Awesome pelos ícones
- Google Fonts pelas tipografias
- Comunidade de desenvolvedores web

---

**Desenvolvido com ❤️ para fazer a diferença na vida de Dona Maria**

*Última atualização: Janeiro 2025*
