/* ============================================================
   QG DE VALOR — Interações do site
   Edite os links de contato e os detalhes dos serviços aqui.
   Site estático: não depende de backend para funcionar.
   ============================================================ */

'use strict';

const CONFIG = Object.freeze({
  whatsapp: '5541988223209',             // DDI + DDD + número, sem espaços
  instagram: 'https://www.instagram.com/qgdevalor/'
});

const SERVICES = {
  nfc: {
    name: 'Plaquinhas com NFC',
    category: 'ACESSO INTELIGENTE',
    icon: 'i-radio',
    description: 'Uma forma moderna de compartilhar seus canais digitais. O cliente aproxima um celular compatível e acessa o destino configurado na plaquinha, sem precisar procurar seu contato manualmente.',
    includes: [
      'Acesso por aproximação com tecnologia NFC',
      'Redirecionamento para WhatsApp, Instagram, catálogo ou outro link combinado',
      'Apresentação visual personalizada conforme o formato contratado'
    ]
  },
  qr: {
    name: 'Plaquinhas com QR Code',
    category: 'ACESSO INTELIGENTE',
    icon: 'i-qr',
    description: 'Transforme um simples escaneamento em uma conexão com sua empresa. Ideal para facilitar o acesso a redes sociais, catálogos, pedidos, avaliações ou contatos.',
    includes: [
      'QR Code associado ao endereço digital escolhido',
      'Direcionamento para avaliação, contato, Instagram ou cardápio',
      'Arte de apresentação conforme a proposta contratada'
    ]
  },
  kit: {
    name: 'Kit NFC + QR Code',
    category: 'ACESSO INTELIGENTE',
    icon: 'i-layers',
    description: 'Duas maneiras de conectar o cliente ao seu negócio em uma única solução. Enquanto o NFC atende quem prefere aproximar o celular, o QR Code facilita o acesso por câmera.',
    includes: [
      'Uso complementar de NFC e QR Code',
      'Opções para balcão, recepção ou atendimento presencial',
      'Configuração de destinos digitais conforme a necessidade'
    ]
  },
  google: {
    name: 'Implementação no Google',
    category: 'PRESENÇA DIGITAL',
    icon: 'i-pin',
    description: 'Ajude o público a encontrar informações confiáveis sobre sua empresa. Trabalhamos a estruturação da presença do estabelecimento nas ferramentas de busca e mapas do Google.',
    includes: [
      'Criação ou organização do Perfil da Empresa, quando elegível',
      'Informações comerciais como nome, endereço, horários e canais disponíveis',
      'Orientação sobre localização e avaliações autênticas'
    ]
  },
  catalogo: {
    name: 'Catálogo online (site ou app)',
    category: 'PRESENÇA DIGITAL',
    icon: 'i-window',
    description: 'Apresente seus produtos, serviços e diferenciais em um ambiente digital organizado, com uma identidade visual que represente o seu estabelecimento.',
    includes: [
      'Apresentação de produtos, serviços e informações essenciais',
      'Layout adaptável a celulares e computadores, conforme o projeto',
      'Links para contato, localização e outras funções definidas na proposta'
    ]
  },
  agenda: {
    name: 'Agendamentos online',
    category: 'ATENDIMENTO',
    icon: 'i-calendar',
    description: 'Ofereça um caminho claro para o cliente solicitar serviços e horários. A estrutura é definida de acordo com o funcionamento da sua empresa e pode fazer parte de um site ou aplicativo.',
    includes: [
      'Seleção de serviços e solicitação de horários, conforme o projeto',
      'Encaminhamento de solicitações ao canal de atendimento combinado',
      'Recursos adicionais de agenda ou painel sujeitos à contratação'
    ]
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const selectedServices = new Set();

// Início e menu de navegação.
const header = $('.site-header');
const menuToggle = $('.menu-toggle');
const mobileNav = $('.mobile-nav');
const backToTop = $('.back-to-top');

function setMobileMenu(open) {
  if (!menuToggle || !mobileNav) return;
  mobileNav.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menuToggle.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#${open ? 'i-close' : 'i-menu'}"></use></svg>`;
  document.body.classList.toggle('nav-open', open);
}

menuToggle?.addEventListener('click', () => setMobileMenu(mobileNav.hidden));
$$('.mobile-nav a').forEach(link => link.addEventListener('click', () => setMobileMenu(false)));
window.addEventListener('resize', () => {
  if (window.innerWidth > 990 && !mobileNav.hidden) setMobileMenu(false);
}, { passive: true });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) setMobileMenu(false);
});

function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 35);
  backToTop?.classList.toggle('visible', y > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Animações leves somente quando o usuário não pede movimento reduzido.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('js-motion');
  const observer = new IntersectionObserver((entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });
  $$('.reveal').forEach(el => observer.observe(el));
}

// Filtro por categoria (Todas / Acesso / Presença / Atendimento).
$$('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    $$('.filter-btn').forEach(btn => {
      const active = btn === button;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('.service-card').forEach(card => {
      card.classList.toggle('is-hidden', filter !== 'todos' && card.dataset.category !== filter);
    });
  });
});

// Controle de serviços selecionados para montar a proposta.
const selectedContainer = $('#selected-items');
const formAddServices = $('#form-add-services');

function iconSvg(id) {
  return `<svg class="icon" aria-hidden="true"><use href="#${id}"></use></svg>`;
}

function updateSelectedServices() {
  if (!selectedContainer) return;
  selectedContainer.replaceChildren();

  if (selectedServices.size === 0) {
    const empty = document.createElement('span');
    empty.className = 'empty-selection';
    empty.textContent = 'Escolha serviços na seção “Soluções” ou marque abaixo.';
    selectedContainer.append(empty);
  } else {
    selectedServices.forEach(id => {
      const chip = document.createElement('span');
      chip.className = 'selected-chip';
      chip.append(document.createTextNode(SERVICES[id].name));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.setAttribute('aria-label', `Remover ${SERVICES[id].name} da proposta`);
      remove.innerHTML = iconSvg('i-close');
      remove.addEventListener('click', () => toggleService(id));
      chip.append(remove);
      selectedContainer.append(chip);
    });
  }
  $$('[data-add]').forEach(button => {
    const active = selectedServices.has(button.dataset.add);
    button.classList.toggle('selected', active);
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', `${active ? 'Remover' : 'Adicionar'} ${SERVICES[button.dataset.add].name} ${active ? 'da' : 'à'} proposta`);
    button.innerHTML = iconSvg(active ? 'i-check' : 'i-plus');
  });
  const dialogButton = $('#dialog-add');
  const current = dialogButton?.dataset.service;
  if (current && SERVICES[current]) {
    dialogButton.innerHTML = `${selectedServices.has(current) ? 'Remover da proposta' : 'Adicionar à minha proposta'} ${iconSvg(selectedServices.has(current) ? 'i-minus' : 'i-plus')}`;
  }
}

function toggleService(id) {
  if (!SERVICES[id]) return;
  if (selectedServices.has(id)) selectedServices.delete(id);
  else selectedServices.add(id);
  updateSelectedServices();
}

$$('[data-add]').forEach(button => button.addEventListener('click', () => toggleService(button.dataset.add)));
formAddServices?.addEventListener('click', () => {
  const all = $('.filter-btn[data-filter="todos"]');
  all?.click();
  $('#solucoes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
updateSelectedServices();

// Janela de detalhes de cada serviço.
const dialog = $('#service-dialog');
const dialogAdd = $('#dialog-add');
function showServiceDetails(id) {
  const item = SERVICES[id];
  if (!item || !dialog) return;
  $('#dialog-kicker').textContent = item.category;
  $('#dialog-title').textContent = item.name;
  $('#dialog-description').textContent = item.description;
  $('#dialog-icon').innerHTML = iconSvg(item.icon);
  const list = $('#dialog-list');
  list.replaceChildren();
  item.includes.forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    list.append(li);
  });
  dialogAdd.dataset.service = id;
  updateSelectedServices();
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}
$$('[data-detail]').forEach(button => button.addEventListener('click', () => showServiceDetails(button.dataset.detail)));
$('#dialog-close')?.addEventListener('click', () => dialog?.close());
dialogAdd?.addEventListener('click', () => toggleService(dialogAdd.dataset.service));
dialog?.addEventListener('click', event => {
  // Fecha ao tocar fora da caixa, mas não ao clicar no conteúdo.
  const bounds = dialog.getBoundingClientRect();
  const isOutside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (isOutside) dialog.close();
});

// Formulário: prepara uma mensagem no WhatsApp, sem enviar dados a backend.
$('#quote-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const nameEl = $('#customer-name');
  const businessEl = $('#business-name');
  const name = nameEl.value.trim();
  const business = businessEl.value.trim();
  const segment = $('#business-type').value;
  const additional = $('#customer-message').value.trim();
  const formError = $('#form-error');
  formError.textContent = '';

  if (!name || !business) {
    formError.textContent = 'Preencha seu nome e o nome do estabelecimento para continuar.';
    if (!name) nameEl.focus(); else businessEl.focus();
    return;
  }

  const selectedNames = [...selectedServices].map(id => `• ${SERVICES[id].name}`);
  const text = [
    'Olá, equipe QG de Valor! Gostaria de conversar sobre uma solução digital para meu negócio.',
    '',
    `*Nome:* ${name}`,
    `*Estabelecimento:* ${business}`,
    segment ? `*Segmento:* ${segment}` : null,
    '',
    '*Tenho interesse em:*',
    selectedNames.length ? selectedNames.join('\n') : 'Conhecer as soluções e receber uma orientação',
    additional ? `\n*Minha necessidade:* ${additional}` : null,
    '',
    'Podemos conversar?'
  ].filter(line => line !== null).join('\n');

  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  // Abrir na própria aba evita bloqueio de pop-ups em navegadores móveis.
  window.location.assign(url);
});

// FAQs: mantém só uma resposta expandida por vez.
$$('.faq-list details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    $$('.faq-list details').forEach(other => {
      if (other !== detail) other.open = false;
    });
  });
});

// Rodapé.
const year = $('#copyright-year');
if (year) year.textContent = String(new Date().getFullYear());
