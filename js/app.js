document.addEventListener('DOMContentLoaded', function () {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenuBtn.addEventListener('click', function () {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
  });
  document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenuBtn.focus();
    }
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.classList.toggle('hidden', expanded);
      if (icon) icon.classList.toggle('rotate-180', !expanded);
    });
  });

  // Automation Modules Data & Tabs
  const modulesData = (window.FORJACORE_DATA && window.FORJACORE_DATA.modulesData) || {};

  const moduleTabs = document.querySelectorAll('.module-tab');
  const moduleBadge = document.getElementById('module-badge');
  const moduleDesc = document.getElementById('module-description');
  const moduleTags = document.getElementById('module-tags');

  moduleTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-module');
      const data = modulesData[key];
      if (!data) return;

      moduleTabs.forEach(function (t) {
        t.classList.remove('tab-active');
        t.classList.add('border-white/10');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('tab-active');
      btn.classList.remove('border-white/10');
      btn.setAttribute('aria-selected', 'true');

      moduleBadge.textContent = data.badge;
      moduleDesc.textContent = data.desc;
      moduleTags.innerHTML = data.tags.map(function (tag) {
        return '<span class="px-2.5 py-1 rounded-md bg-white/5 text-xs text-slate-300 border border-white/10">' + tag + '</span>';
      }).join('');
    });
  });

  // Omnichannel Simulator
  const channelsData = (window.FORJACORE_DATA && window.FORJACORE_DATA.channelsData) || {};
  const quickReplies = (window.FORJACORE_DATA && window.FORJACORE_DATA.quickReplies) || {};

  const channelBtns = document.querySelectorAll('.channel-btn');
  const channelChatMessages = document.getElementById('channel-chat-messages');
  const channelResetBtn = document.getElementById('channel-reset-btn');
  const quickPromptBtns = document.querySelectorAll('.quick-prompt-btn');
  const crmContactName = document.getElementById('crm-contact-name');
  const crmChannelBadge = document.getElementById('crm-channel-badge');
  const crmInterestText = document.getElementById('crm-interest-text');
  const crmInterestBar = document.getElementById('crm-interest-bar');
  const crmAiSummary = document.getElementById('crm-ai-summary');
  const crmBotToggle = document.getElementById('crm-bot-toggle');
  let activeChannel = 'whatsapp';
  let typingTimer = null;

  function updateInterest(pct, label, textColor, barColor, summary) {
    if (crmInterestText) {
      crmInterestText.textContent = label;
      crmInterestText.className = 'font-bold ' + textColor;
    }
    if (crmInterestBar) {
      crmInterestBar.style.width = pct + '%';
      crmInterestBar.className = 'h-full rounded-full transition-all duration-300 ' + barColor;
    }
    if (crmAiSummary) crmAiSummary.textContent = summary;
  }

  function createBubble(from, text) {
    if (from === 'client') {
      return (
        '<div class="flex justify-start">' +
          '<div class="max-w-[85%] px-3 py-2 rounded-xl rounded-tl-sm bg-white/10 text-xs text-slate-100">' +
            text +
          '</div>' +
        '</div>'
      );
    }
    return (
      '<div class="flex justify-end">' +
        '<div class="max-w-[88%] px-3 py-2 rounded-xl rounded-tr-sm bg-cyan-500/15 border border-cyan-400/25 text-xs text-cyan-100">' +
          '<span class="block text-[9px] font-semibold uppercase tracking-wider text-cyan-300 mb-0.5">ForjaCore IA</span>' +
          text +
        '</div>' +
      '</div>'
    );
  }

  function renderSimulator(channelKey) {
    if (typingTimer) clearTimeout(typingTimer);
    const data = channelsData[channelKey];
    if (!data) return;
    const step = data.steps[0];

    if (crmContactName) crmContactName.textContent = data.contactName;
    if (crmChannelBadge) {
      crmChannelBadge.textContent = data.channelBadge;
      crmChannelBadge.className = data.channelBadgeClass;
    }
    if (crmBotToggle) crmBotToggle.textContent = data.botOn ? 'BOT ON' : 'BOT OFF';

    updateInterest(data.interestPct, data.interestLabel, data.interestColor, data.barColor, data.aiSummary);

    channelChatMessages.innerHTML = step.messages.map(function (msg) {
      return createBubble(msg.from, msg.text);
    }).join('');
  }

  channelBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-channel');
      if (!channelsData[key]) return;
      activeChannel = key;

      channelBtns.forEach(function (b) {
        b.className = 'channel-btn w-full text-left p-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all flex items-start gap-2.5';
        b.setAttribute('aria-selected', 'false');
      });
      btn.className = 'channel-btn w-full text-left p-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 transition-all flex items-start gap-2.5';
      btn.setAttribute('aria-selected', 'true');

      renderSimulator(activeChannel);
    });
  });

  quickPromptBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const reply = quickReplies[btn.getAttribute('data-quick-prompt')];
      if (!reply) return;
      if (typingTimer) clearTimeout(typingTimer);

      const typingId = 'typing-indicator';
      const oldTyping = document.getElementById(typingId);
      if (oldTyping) oldTyping.remove();

      channelChatMessages.insertAdjacentHTML('beforeend', createBubble('client', reply.clientText));
      channelChatMessages.insertAdjacentHTML(
        'beforeend',
        '<div id="' + typingId + '" class="flex justify-end">' +
          '<div class="px-3 py-2 rounded-xl rounded-tr-sm bg-cyan-500/10 border border-cyan-400/20 flex items-center gap-1.5">' +
            '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>' +
          '</div>' +
        '</div>'
      );
      channelChatMessages.scrollTop = channelChatMessages.scrollHeight;

      typingTimer = setTimeout(function () {
        const indicator = document.getElementById(typingId);
        if (indicator) indicator.outerHTML = createBubble('bot', reply.botText);
        updateInterest(reply.interestPct, reply.interestLabel, reply.interestColor, reply.barColor, reply.aiSummary);
        channelChatMessages.scrollTop = channelChatMessages.scrollHeight;
      }, 650);
    });
  });

  if (channelResetBtn) {
    channelResetBtn.addEventListener('click', function () {
      renderSimulator(activeChannel);
    });
  }

  renderSimulator(activeChannel);

  // ROI Calculator
  const roiMessages = document.getElementById('roi-messages');
  const roiMinutes = document.getElementById('roi-minutes');
  const roiMessagesVal = document.getElementById('roi-messages-val');
  const roiMinutesVal = document.getElementById('roi-minutes-val');
  const roiHours = document.getElementById('roi-hours');
  const roiChats = document.getElementById('roi-chats');
  const roiLeads = document.getElementById('roi-leads');

  function updateRoi() {
    if (!roiMessages || !roiMinutes) return;
    const msgs = Number(roiMessages.value);
    const mins = Number(roiMinutes.value);
    const monthlyChats = msgs * 30;
    const savedHours = Math.round((monthlyChats * mins * 0.8) / 60);
    const recoveredLeads = Math.round(monthlyChats * 0.12);

    roiMessagesVal.textContent = msgs + ' chats/día';
    roiMinutesVal.textContent = mins + ' min';
    roiHours.textContent = savedHours.toLocaleString('es-AR') + ' hs';
    roiChats.textContent = monthlyChats.toLocaleString('es-AR');
    roiLeads.textContent = '+' + recoveredLeads.toLocaleString('es-AR') + ' / mes';
  }

  if (roiMessages && roiMinutes) {
    roiMessages.addEventListener('input', updateRoi);
    roiMinutes.addEventListener('input', updateRoi);
    updateRoi();
  }
  // Demo Modal
  const demoModal = document.getElementById('demo-modal');
  const demoFormView = document.getElementById('demo-form-view');
  const demoSuccessView = document.getElementById('demo-success-view');
  const demoForm = document.getElementById('demo-form');
  const demoFocusSelect = document.getElementById('demo-focus');
  const demoSuccessText = document.getElementById('demo-success-text');
  const demoWhatsappLink = document.getElementById('demo-whatsapp-link');
  const demoCopyBtn = document.getElementById('demo-copy-btn');
  let lastSummaryText = '';

  let lastFocusedElement = null;

  function openDemoModal(preset) {
    lastFocusedElement = document.activeElement;
    if (preset && demoFocusSelect) {
      demoFocusSelect.value = preset;
    }
    demoFormView.classList.remove('hidden');
    demoSuccessView.classList.add('hidden');
    demoModal.classList.remove('hidden');
    demoModal.classList.add('flex');
    const nameInput = document.getElementById('demo-name');
    if (nameInput) nameInput.focus();
  }

  function closeDemoModal() {
    demoModal.classList.add('hidden');
    demoModal.classList.remove('flex');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('[data-open-demo="true"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDemoModal(btn.getAttribute('data-demo-preset'));
    });
  });
  document.getElementById('close-modal-btn').addEventListener('click', closeDemoModal);
  document.getElementById('demo-done-btn').addEventListener('click', closeDemoModal);
  demoModal.addEventListener('click', function (e) {
    if (e.target === demoModal) closeDemoModal();
  });
  document.addEventListener('keydown', function (e) {
    if (demoModal.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      closeDemoModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = demoModal.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]'
      );
      const visible = Array.prototype.filter.call(focusable, function (el) {
        return el.offsetParent !== null;
      });
      if (!visible.length) return;
      const first = visible[0];
      const last = visible[visible.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  demoCopyBtn.addEventListener('click', function () {
    if (!lastSummaryText) return;
    const labelSpan = demoCopyBtn.querySelector('span');
    const onCopied = function () {
      if (labelSpan) labelSpan.textContent = '¡Resumen copiado!';
      setTimeout(function () {
        if (labelSpan) labelSpan.textContent = 'Copiar resumen';
      }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastSummaryText).then(onCopied).catch(function () {
        const ta = document.createElement('textarea');
        ta.value = lastSummaryText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        onCopied();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = lastSummaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onCopied();
    }
  });

  demoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('demo-name').value.trim();
    const contact = document.getElementById('demo-contact').value.trim();
    const focus = demoFocusSelect.value;

    lastSummaryText =
      'Hola ForjaCore, quiero pedir una demo gratis.\nNombre/Empresa: ' +
      name +
      '\nContacto: ' +
      contact +
      '\nInterés: ' +
      focus;

    try {
      localStorage.setItem('forjacore_last_demo', JSON.stringify({ name, contact, focus }));
    } catch (err) {}

    demoWhatsappLink.href = 'https://wa.me/5493541706770?text=' + encodeURIComponent(lastSummaryText);
    demoSuccessText.textContent =
      'Gracias, ' + name + '. Preparamos tu demo de ' + focus + ' y te contactaremos a ' + contact + '.';
    demoFormView.classList.add('hidden');
    demoSuccessView.classList.remove('hidden');
    demoForm.reset();
  });
  // Scroll Reveal & Card Glow
  const revealTargets = document.querySelectorAll(
    '#social-proof, #problema-solucion, #automatizacion, #omnicanal, #productos, #calculadora, #como-funciona, #integraciones, #testimonios, #precios, #faq, #demo, #productos article'
  );
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  document.querySelectorAll('#productos article').forEach(function (card) {
    card.classList.add('card-glow');
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - rect.left + 'px');
      card.style.setProperty('--my', e.clientY - rect.top + 'px');
    });
  });
  // Floating Chat Widget
  const widgetToggleBtn = document.getElementById('widget-toggle-btn');
  const widgetCloseBtn = document.getElementById('widget-close-btn');
  const widgetPanel = document.getElementById('widget-panel');
  const widgetMessages = document.getElementById('widget-messages');
  const widgetAnswers = {
    como: {
      q: '¿Cómo funciona?',
      a: 'Conectamos tus chats con tu catálogo o agenda. La IA responde 24/7, califica al cliente y registra todo en tu CRM.'
    },
    canales: {
      q: '¿Qué canales conecta?',
      a: 'WhatsApp Business, Instagram DM y Facebook Messenger, todo centralizado en un solo panel.'
    },
    demo: {
      q: 'Quiero mi demo',
      a: '¡Genial! Tocá el botón "Pedir demo gratis ahora" de abajo y te preparamos una prueba con tu negocio.'
    }
  };
  let widgetTimer = null;

  function toggleWidget(forceOpen) {
    if (!widgetPanel || !widgetToggleBtn) return;
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : widgetPanel.classList.contains('hidden');
    widgetPanel.classList.toggle('hidden', !shouldOpen);
    widgetToggleBtn.setAttribute('aria-expanded', String(shouldOpen));
  }

  if (widgetToggleBtn) {
    widgetToggleBtn.addEventListener('click', function () {
      toggleWidget();
    });
  }
  if (widgetCloseBtn) {
    widgetCloseBtn.addEventListener('click', function () {
      toggleWidget(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && widgetPanel && !widgetPanel.classList.contains('hidden')) {
      toggleWidget(false);
    }
  });

  document.querySelectorAll('.widget-q-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = widgetAnswers[btn.getAttribute('data-widget-q')];
      if (!item || !widgetMessages) return;
      if (widgetTimer) clearTimeout(widgetTimer);

      const oldTyping = document.getElementById('widget-typing');
      if (oldTyping) oldTyping.remove();

      widgetMessages.insertAdjacentHTML(
        'beforeend',
        '<div class="flex justify-end"><div class="max-w-[85%] px-3 py-2 rounded-xl rounded-tr-sm bg-white/10 text-slate-100">' +
          item.q +
        '</div></div>'
      );
      widgetMessages.insertAdjacentHTML(
        'beforeend',
        '<div id="widget-typing" class="flex justify-start"><div class="px-3 py-2 rounded-xl rounded-tl-sm bg-cyan-500/10 border border-cyan-400/20 flex items-center gap-1.5">' +
          '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>' +
        '</div></div>'
      );
      widgetMessages.scrollTop = widgetMessages.scrollHeight;

      widgetTimer = setTimeout(function () {
        const typing = document.getElementById('widget-typing');
        if (typing) {
          typing.outerHTML =
            '<div class="flex justify-start"><div class="max-w-[85%] px-3 py-2 rounded-xl rounded-tl-sm bg-cyan-500/15 border border-cyan-400/25 text-cyan-100">' +
              item.a +
            '</div></div>';
        }
        widgetMessages.scrollTop = widgetMessages.scrollHeight;
      }, 550);
    });
  });
  // Active Nav Link on Scroll (Scrollspy)
  const navLinks = document.querySelectorAll('#desktop-nav .nav-link');
  const spySections = document.querySelectorAll('#hero, #automatizacion, #omnicanal, #productos, #como-funciona, #integraciones, #precios, #faq');

  if ('IntersectionObserver' in window && navLinks.length && spySections.length) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeHref = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('text-cyan-300', link.getAttribute('href') === activeHref);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    spySections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  }
  // Scroll Progress Bar
  const scrollProgress = document.getElementById('scroll-progress');
  if (scrollProgress) {
    window.addEventListener(
      'scroll',
      function () {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        scrollProgress.style.width = pct + '%';
      },
      { passive: true }
    );
  }

  // Hero Stat Counters
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      const target = Number(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  // Close Floating Chat on Outside Click + Back to Top
  const floatingChat = document.getElementById('floating-chat');
  document.addEventListener('click', function (e) {
    if (
      floatingChat &&
      widgetPanel &&
      !widgetPanel.classList.contains('hidden') &&
      !floatingChat.contains(e.target)
    ) {
      toggleWidget(false);
    }
  });

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener(
      'scroll',
      function () {
        backToTopBtn.classList.toggle('hidden', window.scrollY < 500);
      },
      { passive: true }
    );
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

