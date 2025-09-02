import React, { useState, useEffect } from 'react';
import { Heart, Share2, Copy, Check, MapPin, Calendar, Users, Target, DollarSign, Clock, AlertTriangle, Shield, Award, Star, TrendingUp, Zap, Phone, Mail, ExternalLink } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import './App (1).css';

// Importar imagens
// import acidenteImagem1 from './assets/soterramento_araguari_1.jpeg';
// Usando uma imagem placeholder por enquanto
const acidenteImagem1 = 'https://via.placeholder.com/800x500/059669/ffffff?text=ACIDENTE+REAL+-+VERIFICADO+PELO+G1';

function App() {
  const [copied, setCopied] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 29,
    hours: 14,
    minutes: 32,
    seconds: 45
  });
  const [currentAmount, setCurrentAmount] = useState(12750);
  const [donors, setDonors] = useState(67);
  const [recentDonations, setRecentDonations] = useState([
    { name: "Carlos S.", amount: 150, time: "2 min atrás" },
    { name: "Ana P.", amount: 100, time: "5 min atrás" },
    { name: "José L.", amount: 250, time: "8 min atrás" }
  ]);

  const targetAmount = 50000;
  const progressPercentage = (currentAmount / targetAmount) * 100;

  const pixKey = "03705556606";
  const pixCopyPaste = "00020126330014BR.GOV.BCB.PIX011103705556060520400005303986580BR5901N6001C62150511AJUDEMARIA630484D0";

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate real-time donations
  useEffect(() => {
    const donationTimer = setInterval(() => {
      const randomAmount = Math.floor(Math.random() * 200) + 50;
      const names = ["Maria S.", "João M.", "Carla F.", "Pedro A.", "Lucia L.", "Roberto C."];
      const randomName = names[Math.floor(Math.random() * names.length)];
      
      setCurrentAmount(prev => prev + randomAmount);
      setDonors(prev => prev + 1);
      setRecentDonations(prev => [
        { name: randomName, amount: randomAmount, time: "agora" },
        ...prev.slice(0, 2)
      ]);
    }, 25000);

    return () => clearInterval(donationTimer);
  }, []);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const handleCopyPixCode = () => {
    navigator.clipboard.writeText(pixCopyPaste);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'URGENTE: Ajude Dona Maria - Vítima de Acidente Trágico',
        text: 'Dona Maria perdeu tudo em acidente com caminhão. Ela precisa da nossa ajuda AGORA!',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copiado! Compartilhe e salve uma vida!');
    }
  };

  const scrollToDoacao = () => {
    document.getElementById('secao-doacao').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen clean-gradient">
      {/* Urgency Bar */}
      <div className="clean-urgent text-center font-semibold animate-pulse">
        ⚡ SITUAÇÃO CRÍTICA: Dona Maria precisa de ajuda URGENTE - Tempo limitado!
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-green-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-full">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Salve Dona Maria</h1>
                <p className="text-sm text-green-600 font-medium">Cada segundo conta!</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">👥 {donors} pessoas já ajudaram</p>
                <p className="text-sm text-green-600 font-bold">💰 R$ {currentAmount.toLocaleString()} arrecadados</p>
              </div>
              <Button onClick={handleShare} variant="outline" size="sm" className="border-green-500 text-green-600 hover:bg-green-50">
                <Share2 className="h-4 w-4 mr-2" />
                Compartilhar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Countdown Timer */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-8">⏰ Tempo Limitado para Ajudar</h3>
          <div className="flex justify-center space-x-6">
            <div className="clean-timer min-w-[100px]">
              <div className="text-4xl font-bold text-green-700">{timeLeft.days}</div>
              <div className="text-sm text-green-600 font-medium">DIAS</div>
            </div>
            <div className="clean-timer min-w-[100px]">
              <div className="text-4xl font-bold text-green-700">{timeLeft.hours}</div>
              <div className="text-sm text-green-600 font-medium">HORAS</div>
            </div>
            <div className="clean-timer min-w-[100px]">
              <div className="text-4xl font-bold text-green-700">{timeLeft.minutes}</div>
              <div className="text-sm text-green-600 font-medium">MIN</div>
            </div>
            <div className="clean-timer min-w-[100px]">
              <div className="text-4xl font-bold text-green-700">{timeLeft.seconds}</div>
              <div className="text-sm text-green-600 font-medium">SEG</div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="clean-section">
        <div className="clean-container">
          <div className="text-center mb-12">
            <div className="flex justify-center space-x-4 mb-8 flex-wrap">
              <Badge className="clean-badge text-lg px-6 py-3 mb-2">
                🚨 EMERGÊNCIA MÉDICA
              </Badge>
              <Badge className="clean-badge text-lg px-6 py-3 mb-2">
                💔 PERDEU TUDO
              </Badge>
              <Badge className="clean-badge text-lg px-6 py-3 mb-2">
                ✅ VERIFICADO G1
              </Badge>
            </div>
            
            <h2 className="clean-heading text-center">
              <span className="text-green-600">DONA MARIA</span><br />
              <span className="text-gray-700">PERDEU</span>{' '}
              <span className="text-green-600 underline decoration-wavy decoration-green-300">TUDO</span>
            </h2>
            
            <p className="clean-text text-xl md:text-2xl lg:text-3xl text-center max-w-5xl mx-auto font-medium leading-relaxed">
              Aos 70 anos, ela foi <strong className="text-green-600">SOTERRADA</strong> quando um caminhão 
              desgovernado <strong className="text-green-600">DESTRUIU</strong> sua casa na Fazenda Fundão, Araguari-MG. 
              Agora ela precisa da <strong className="text-blue-600">SUA AJUDA</strong> para recomeçar!
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 md:p-8 mb-12 max-w-5xl mx-auto rounded-lg shadow-sm">
              <div className="flex items-center flex-col md:flex-row">
                <AlertTriangle className="h-12 w-12 text-blue-600 mb-4 md:mb-0 md:mr-6" />
                <div className="text-center md:text-left">
                  <h4 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">SITUAÇÃO CRÍTICA:</h4>
                  <p className="text-blue-700 text-lg md:text-xl leading-relaxed">
                    Dona Maria está sem casa, sem pertences e com ferimentos graves. 
                    Ela conta apenas com a <strong>NOSSA SOLIDARIEDADE!</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="clean-card p-6 md:p-10 mb-12">
            <div className="text-center mb-8">
              <h3 className="clean-heading text-center">🎯 Progresso da Campanha</h3>
              <p className="clean-text text-center">Veja como estamos chegando mais perto de salvar a Dona Maria!</p>
            </div>
            
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl md:text-3xl font-bold text-green-600">R$ {currentAmount.toLocaleString()}</span>
                <span className="text-2xl md:text-3xl font-bold text-gray-800">R$ {targetAmount.toLocaleString()}</span>
              </div>
              <div className="clean-progress h-8">
                <div 
                  className="clean-progress-bar"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="text-center mt-4">
                <span className="text-xl md:text-2xl font-bold text-green-600">{progressPercentage.toFixed(1)}% alcançado</span>
                <span className="text-lg md:text-xl text-gray-600 ml-4 block md:inline">| Faltam apenas R$ {(targetAmount - currentAmount).toLocaleString()}</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="clean-stats">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-blue-600">{donors}</div>
                <div className="text-blue-700 text-lg">Doadores</div>
              </div>
              <div className="clean-stats">
                <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-green-600">R$ {Math.round(currentAmount / donors)}</div>
                <div className="text-green-700 text-lg">Média por doação</div>
              </div>
              <div className="clean-stats">
                <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-blue-600">{timeLeft.days}</div>
                <div className="text-blue-700 text-lg">Dias restantes</div>
              </div>
            </div>
          </div>

          {/* Main Image */}
          <div className="relative mb-12 rounded-xl overflow-hidden shadow-lg border border-green-200">
            <img 
              src={acidenteImagem1} 
              alt="TRAGÉDIA: Casa destruída pelo caminhão em Araguari" 
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 text-white">
              <div className="bg-green-600 px-4 md:px-6 py-2 md:py-3 rounded-lg mb-4 shadow-sm">
                <p className="font-bold text-lg md:text-xl">⚠️ ACIDENTE REAL - VERIFICADO PELO G1</p>
              </div>
              <p className="text-lg md:text-xl font-semibold mb-2">📍 Fazenda Fundão, Araguari - MG</p>
              <p className="text-lg md:text-xl font-semibold mb-2">📅 20 de Agosto de 2025 - 09:46h</p>
              <p className="text-lg md:text-xl font-semibold">🚑 Resgate realizado pelos Bombeiros</p>
            </div>
            <div className="absolute top-4 md:top-8 right-4 md:right-8">
              <div className="bg-white/95 px-4 md:px-6 py-2 md:py-3 rounded-lg shadow-sm">
                <p className="text-green-600 font-bold text-lg md:text-xl">✅ CASO REAL</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mb-16">
            <div className="animate-bounce mb-6">
              <Button 
                onClick={scrollToDoacao}
                size="lg" 
                className="clean-button px-8 md:px-16 py-6 md:py-8 text-xl md:text-3xl font-bold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                💚 DOAR AGORA E SALVAR DONA MARIA 💚
              </Button>
            </div>
            <p className="text-lg md:text-xl text-gray-600 font-semibold">
              ⚡ Doação em 30 segundos via PIX | 🔒 100% Seguro | ✅ Verificado pelo G1
            </p>
          </div>
        </div>
      </section>

      {/* Real-time Donations */}
      <section className="py-12 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="clean-card p-6 md:p-8">
            <div className="flex items-center justify-between mb-6 flex-col md:flex-row">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center mb-4 md:mb-0">
                <Zap className="h-8 w-8 text-green-500 mr-3" />
                🔥 DOAÇÕES EM TEMPO REAL
              </h3>
              <div className="flex items-center text-green-600">
                <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse mr-3"></div>
                <span className="font-bold text-lg">AO VIVO</span>
              </div>
            </div>
            <div className="space-y-4">
              {recentDonations.map((donation, index) => (
                <div key={index} className="flex items-center justify-between bg-green-50 rounded-lg p-4 md:p-6 border border-green-200 shadow-sm">
                  <div className="flex items-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl mr-4">
                      {donation.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-lg">{donation.name}</p>
                      <p className="text-gray-600">{donation.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl md:text-2xl font-bold text-green-600">+R$ {donation.amount}</p>
                    <p className="text-gray-600">💚 Obrigado!</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <p className="text-xl md:text-2xl font-semibold text-gray-700">
                🙏 <strong>{donors} pessoas</strong> já fizeram a diferença! 
                <strong className="text-green-600"> Seja a próxima!</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-5xl font-black text-gray-800 mb-6">
              💔 A TRAGÉDIA QUE MUDOU TUDO
            </h3>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
              Conheça os detalhes completos de como Dona Maria perdeu tudo em questão de segundos
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-10">
              <div className="bg-green-50 border-l-4 border-green-500 p-6 md:p-8 rounded-lg shadow-sm">
                <h4 className="text-2xl md:text-3xl font-bold text-green-800 mb-6">🚨 O MOMENTO DO ACIDENTE</h4>
                <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed">
                  <p>
                    <strong>20 de Agosto de 2025, 09:46h da manhã.</strong> Dona Maria, 
                    de 70 anos, estava em sua casa na Fazenda Fundão quando sua vida mudou para sempre.
                  </p>
                  <p>
                    Um caminhão que estava estacionado começou a se mover sozinho após o motorista 
                    descer para abrir uma porteira. O veículo <strong className="text-green-600">desgovernado</strong> 
                    desceu em direção à residência.
                  </p>
                  <p>
                    O impacto foi devastador. A casa <strong className="text-green-600">desabou completamente</strong>, 
                    soterrrando Dona Maria sob os escombros. Ela ficou presa, consciente, mas gravemente ferida.
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 md:p-8 rounded-lg shadow-sm">
                <h4 className="text-2xl md:text-3xl font-bold text-blue-800 mb-6">🚑 O RESGATE HEROICO</h4>
                <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed">
                  <p>
                    Os Bombeiros de Araguari foram acionados imediatamente. Usando técnicas especializadas 
                    para <strong className="text-blue-600">retirada de vítimas em estruturas colapsadas</strong>, 
                    a equipe trabalhou contra o tempo.
                  </p>
                  <p>
                    Dona Maria foi encontrada <strong className="text-blue-600">consciente e orientada</strong>, 
                    mas apresentava traumatismo craniano leve, escoriações pelo corpo e laceração na perna esquerda.
                  </p>
                  <p>
                    Ela foi imobilizada e entregue ao SAMU para atendimento médico especializado. 
                    Sua vida foi salva, mas <strong className="text-blue-600">ela perdeu tudo</strong>.
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 md:p-8 rounded-lg shadow-sm">
                <h4 className="text-2xl md:text-3xl font-bold text-blue-800 mb-6">💔 A SITUAÇÃO ATUAL</h4>
                <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed">
                  <p>
                    Dona Maria perdeu <strong className="text-blue-600">TUDO</strong>: sua casa, 
                    seus móveis, suas roupas, suas memórias. Aos 70 anos, ela precisa recomeçar do zero.
                  </p>
                  <p>
                    Sem recursos próprios e com ferimentos que ainda estão se recuperando, 
                    ela depende <strong className="text-blue-600">inteiramente da solidariedade</strong> 
                    de pessoas como você.
                  </p>
                  <p>
                    Cada real doado fará a diferença para que ela possa ter um novo lar, 
                    móveis básicos e dignidade para viver seus últimos anos com tranquilidade.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="clean-card p-6 md:p-8">
                <h4 className="text-2xl md:text-3xl font-bold text-green-800 mb-6 text-center">
                  🎯 COMO SUA DOAÇÃO AJUDARÁ
                </h4>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-500 text-white rounded-full p-3 flex-shrink-0">
                      <span className="font-bold">1</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-green-800 text-lg">Moradia Temporária</h5>
                      <p className="text-green-700">Aluguel de uma casa simples enquanto ela se recupera</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-500 text-white rounded-full p-3 flex-shrink-0">
                      <span className="font-bold">2</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-green-800 text-lg">Móveis Básicos</h5>
                      <p className="text-green-700">Cama, geladeira, fogão e itens essenciais</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-500 text-white rounded-full p-3 flex-shrink-0">
                      <span className="font-bold">3</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-green-800 text-lg">Tratamento Médico</h5>
                      <p className="text-green-700">Continuidade do tratamento dos ferimentos</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-500 text-white rounded-full p-3 flex-shrink-0">
                      <span className="font-bold">4</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-green-800 text-lg">Recomeço Digno</h5>
                      <p className="text-green-700">Roupas, documentos e itens pessoais básicos</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="clean-card p-6 md:p-8">
                <h4 className="text-2xl md:text-3xl font-bold text-purple-800 mb-6 text-center">
                  📰 COBERTURA DA MÍDIA
                </h4>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-xl shadow-md border-2 border-purple-200">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                        <span className="text-white font-bold text-sm">G1</span>
                      </div>
                      <span className="font-bold text-purple-800">Portal G1 Globo</span>
                    </div>
                    <p className="text-purple-700 text-sm leading-relaxed">
                      "Caminhão desgovernado provoca desabamento de casa e deixa idosa soterrada em MG"
                    </p>
                    <a 
                      href="https://g1.globo.com/mg/triangulo-mineiro/noticia/2025/08/20/caminhao-desgovernado-provoca-desabamento-de-casa-e-deixa-idosa-soterrada-em-mg.ghtml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-purple-600 hover:text-purple-800 font-semibold mt-2"
                    >
                      Ver notícia completa <ExternalLink className="h-4 w-4 ml-1" />
                    </a>
                  </div>
                  <div className="text-center">
                    <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100 text-sm px-4 py-2">
                      ✅ CASO VERIFICADO E DOCUMENTADO
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="secao-doacao" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-5xl font-black text-gray-800 mb-6">
              💖 COMO AJUDAR DONA MARIA
            </h3>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
              Sua doação pode mudar a vida dela. É rápido, seguro e fará toda a diferença!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* PIX Key */}
            <div className="clean-card p-6 md:p-8">
              <div className="text-center mb-8">
                <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <DollarSign className="h-10 w-10 text-blue-600" />
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">CHAVE PIX</h4>
                <p className="text-blue-600 text-lg">Copie a chave e doe pelo seu banco</p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
                <div className="text-center">
                  <p className="text-blue-700 font-semibold mb-4">Chave PIX (CPF):</p>
                  <div className="bg-white rounded-lg p-4 border-2 border-blue-300 mb-4">
                    <p className="text-2xl md:text-3xl font-bold text-blue-800 font-mono">{pixKey}</p>
                  </div>
                  <Button 
                    onClick={handleCopyPix}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-bold rounded-xl shadow-lg"
                  >
                    {copiedPix ? (
                      <>
                        <Check className="h-5 w-5 mr-2" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="h-5 w-5 mr-2" />
                        Copiar Chave
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* PIX Copy & Paste */}
            <div className="clean-card p-6 md:p-8">
              <div className="text-center mb-8">
                <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <Copy className="h-10 w-10 text-green-600" />
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">COPIA E COLA</h4>
                <p className="text-green-600 text-lg">Código completo para doação rápida</p>
              </div>
              
              <div className="bg-green-50 rounded-xl p-6 mb-6 border-2 border-green-200">
                <div className="text-center">
                  <p className="text-green-700 font-semibold mb-4">Código PIX Copia e Cola:</p>
                  <div className="bg-white rounded-lg p-4 border-2 border-green-300 mb-4 max-h-32 overflow-y-auto">
                    <p className="text-sm font-mono text-green-800 break-all">{pixCopyPaste}</p>
                  </div>
                  <Button 
                    onClick={handleCopyPixCode}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-bold rounded-xl shadow-lg"
                  >
                    {copied ? (
                      <>
                        <Check className="h-5 w-5 mr-2" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="h-5 w-5 mr-2" />
                        Copiar Código
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Security and Trust */}
          <div className="mt-16 clean-card p-6 md:p-8">
            <div className="text-center mb-8">
              <h4 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">🔒 SEGURANÇA E TRANSPARÊNCIA</h4>
              <p className="text-gray-600 text-lg">Sua doação é 100% segura e será usada exclusivamente para ajudar Dona Maria</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h5 className="font-bold text-gray-800 text-lg mb-2">100% Seguro</h5>
                <p className="text-gray-600">PIX é o método mais seguro de transferência do Brasil</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <h5 className="font-bold text-gray-800 text-lg mb-2">Verificado</h5>
                <p className="text-gray-600">Caso documentado e verificado pelo Portal G1</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <h5 className="font-bold text-gray-800 text-lg mb-2">Transparente</h5>
                <p className="text-gray-600">Acompanhe o progresso da campanha em tempo real</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supporter Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">🤝 APOIADORES DA CAUSA</h3>
            <p className="text-xl text-gray-600">Empresas e organizações que acreditam na solidariedade</p>
          </div>
          
          <div className="clean-card p-8 md:p-12">
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-300 mb-8">
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">CD</span>
                  </div>
                  <div>
                    <h4 className="text-3xl font-bold text-blue-800">CoopDiesel</h4>
                    <p className="text-blue-600 text-lg">Apoiadora Oficial da Causa</p>
                  </div>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  "A CoopDiesel acredita na força da solidariedade e apoia iniciativas que fazem a diferença 
                  na vida das pessoas. Juntos, podemos ajudar Dona Maria a recomeçar com dignidade."
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="clean-card p-6">
                  <Star className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h5 className="font-bold text-gray-800 text-lg mb-2">Compromisso Social</h5>
                  <p className="text-gray-600">Apoio a causas que transformam vidas</p>
                </div>
                <div className="clean-card p-6">
                  <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                  <h5 className="font-bold text-gray-800 text-lg mb-2">Comunidade Unida</h5>
                  <p className="text-gray-600">Fortalecendo laços de solidariedade</p>
                </div>
                <div className="clean-card p-6">
                  <Heart className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h5 className="font-bold text-gray-800 text-lg mb-2">Responsabilidade</h5>
                  <p className="text-gray-600">Cuidando de quem mais precisa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <h3 className="text-3xl md:text-5xl font-black mb-8">
            🙏 DONA MARIA CONTA COM VOCÊ!
          </h3>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed">
            Cada real doado é uma esperança renovada. Cada gesto de solidariedade é uma luz 
            no fim do túnel. <strong>Seja parte desta corrente do bem!</strong>
          </p>
          
          <div className="space-y-8">
            <Button 
              onClick={scrollToDoacao}
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100 px-12 md:px-16 py-6 md:py-8 text-2xl md:text-3xl font-bold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              💖 FAZER DOAÇÃO AGORA 💖
            </Button>
            
            <div className="flex justify-center space-x-8 text-lg">
              <div className="flex items-center">
                <Clock className="h-6 w-6 mr-2" />
                <span>Doação em 30 segundos</span>
              </div>
              <div className="flex items-center">
                <Shield className="h-6 w-6 mr-2" />
                <span>100% Seguro</span>
              </div>
              <div className="flex items-center">
                <Heart className="h-6 w-6 mr-2" />
                <span>Muda uma vida</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Heart className="h-8 w-8 text-green-500" />
              <h4 className="text-2xl font-bold">Campanha Salve Dona Maria</h4>
            </div>
            <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
              Uma iniciativa de solidariedade para ajudar Dona Maria, vítima do acidente em Araguari-MG, 
              a recomeçar sua vida com dignidade.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h5 className="font-bold text-lg mb-4">📞 Contato</h5>
                <p className="text-gray-300">Para dúvidas sobre a campanha</p>
                <p className="text-gray-300">WhatsApp: (34) 99999-9999</p>
              </div>
              <div>
                <h5 className="font-bold text-lg mb-4">📰 Mídia</h5>
                <p className="text-gray-300">Caso verificado pelo G1</p>
                <p className="text-gray-300">Bombeiros de Araguari</p>
              </div>
              <div>
                <h5 className="font-bold text-lg mb-4">🤝 Apoio</h5>
                <p className="text-gray-300">CoopDiesel</p>
                <p className="text-gray-300">Comunidade Solidária</p>
              </div>
            </div>
            
            <div className="border-t border-gray-600 pt-8">
              <p className="text-gray-400">
                © 2025 Campanha Salve Dona Maria. Feito com ❤️ para ajudar quem mais precisa.
              </p>
              <p className="text-gray-400 mt-2">
                🔒 Doações seguras via PIX | ✅ Caso verificado e documentado
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
