/**
 * ============================================================================
 * PAINEL DE CONFIGURAÇÃO WHITE-LABEL (EDITAR APENAS AQUI PARA NOVOS CLIENTES)
 * ============================================================================
 */
const CONFIG_OFICINA = {
  nomeOficina: "Auto Mecânica & Funilaria Modelo",
  slogan: "Diagnóstico preciso e orçamento rápido sem enrolação em Nova Veneza - Sumaré.",
  whatsappDestino: "5519997445456", // Apenas números com DDI + DDD
  enderecoTexto: "Av. da Amizade, 4278 - Nova Veneza, Sumaré/SP",
  linkGoogleMaps: "https://maps.google.com/?q=Av.+da+Amizade,+4278+-+Nova+Veneza,+Sumare+-+SP",
  horarioFuncionamento: "Seg a Sex: 08h às 18h | Sáb: 08h às 12h",
  notaGoogle: "4.9 ★ (Mais de 60 avaliações no Google)",
  corPrimaria: "#E63946", // Troque pela cor da fachada/logo da oficina (ex: #2563EB, #F59E0B, #E63946)
  corDestaqueWhatsApp: "#25D366",
  listaServicos: [
    {
      id: "martelinho",
      titulo: "Martelinho de Ouro / Amassados",
      subtitulo: "Remoção de amassados sem danificar a pintura original",
      tempoMedio: "Orçamento por foto",
      iconeSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
    },
    {
      id: "funilaria",
      titulo: "Funilaria e Pintura",
      subtitulo: "Reparo de colisões, riscos profundos e alinhamento de peças",
      tempoMedio: "Avaliação técnica",
      iconeSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 11H5m14 0a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2m14 0V9a2 2 0 0 0-2-2M5 11V9a2 2 0 0 1 2-2m0 0V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M7 7h10"/></svg>`
    },
    {
      id: "injecao",
      titulo: "Injeção Eletrônica & Diagnóstico",
      subtitulo: "Scanner computadorizado, falhas no motor e consumo elevado",
      tempoMedio: "Diagnóstico rápido",
      iconeSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`
    },
    {
      id: "revisao",
      titulo: "Revisão Preventiva / Freios",
      subtitulo: "Troca de óleo, filtros, pastilhas, suspensão e embreagem",
      tempoMedio: "Entrega no mesmo dia",
      iconeSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>`
    },
    {
      id: "estetica",
      titulo: "Estética e Polimento Técnico",
      subtitulo: "Vitrificação, higienização interna e cristalização de pintura",
      tempoMedio: "Agendamento rápido",
      iconeSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>`
    },
    {
      id: "pesada",
      titulo: "Utilitários & Linha Pesada",
      subtitulo: "Atendimento especializado para vans, frotas e caminhões",
      tempoMedio: "Prioridade comercial",
      iconeSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`
    }
  ]
};

/**
 * ============================================================================
 * LÓGICA DA APLICAÇÃO (NÃO PRECISA ALTERAR AO CLONAR)
 * ============================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  // Estado da seleção do usuário
  const estado = {
    veiculo: "",
    servicosSelecionados: [],
    modeloAno: "",
    urgencia: "Para hoje / Urgente",
    observacao: ""
  };

  // 1. Aplicar Variáveis Visuais e Textos da Configuração
  document.documentElement.style.setProperty("--primary-color", CONFIG_OFICINA.corPrimaria);
  document.documentElement.style.setProperty("--whatsapp-color", CONFIG_OFICINA.corDestaqueWhatsApp);

  document.title = `Pré-Orçamento | ${CONFIG_OFICINA.nomeOficina}`;
  document.getElementById("ui-nome-oficina").textContent = CONFIG_OFICINA.nomeOficina;
  document.getElementById("ui-nota-google").textContent = CONFIG_OFICINA.notaGoogle;
  document.getElementById("ui-slogan").textContent = CONFIG_OFICINA.slogan;
  document.getElementById("ui-endereco").textContent = CONFIG_OFICINA.enderecoTexto;
  document.getElementById("ui-horario").textContent = CONFIG_OFICINA.horarioFuncionamento;
  document.getElementById("ui-link-maps").href = CONFIG_OFICINA.linkGoogleMaps;
  document.getElementById("ui-footer-nome").textContent = CONFIG_OFICINA.nomeOficina;
  document.getElementById("ui-ano").textContent = new Date().getFullYear();

  // 2. Renderizar Grid de Serviços Dinamicamente
  const servicesContainer = document.getElementById("services-container");
  CONFIG_OFICINA.listaServicos.forEach((servico) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "service-item";
    btn.dataset.id = servico.id;
    btn.dataset.titulo = servico.titulo;

    btn.innerHTML = `
      <div class="service-left">
        <div class="service-icon">${servico.iconeSvg}</div>
        <div>
          <span class="service-title">${servico.titulo}</span>
          <span class="service-sub">${servico.subtitulo}</span>
          <span class="service-time">${servico.tempoMedio}</span>
        </div>
      </div>
      <div class="check-box" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
    `;

    btn.addEventListener("click", () => {
      btn.classList.toggle("selected");
      const index = estado.servicosSelecionados.indexOf(servico.titulo);
      if (index > -1) {
        estado.servicosSelecionados.splice(index, 1);
      } else {
        estado.servicosSelecionados.push(servico.titulo);
      }
      atualizarResumo();
      ocultarAlerta();
    });

    servicesContainer.appendChild(btn);
  });

  // 3. Eventos de Seleção de Tipo de Veículo
  const vehicleBtns = document.querySelectorAll(".vehicle-btn");
  vehicleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      vehicleBtns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      estado.veiculo = btn.dataset.vehicle;
      atualizarResumo();
      ocultarAlerta();
    });
  });

  // 4. Eventos de Urgência
  const urgencyBtns = document.querySelectorAll(".urgency-btn");
  urgencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      urgencyBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      estado.urgencia = btn.dataset.urgency;
      atualizarResumo();
    });
  });

  // 5. Inputs de Texto
  const inputModelo = document.getElementById("input-modelo");
  const inputObs = document.getElementById("input-obs");

  inputModelo.addEventListener("input", (e) => {
    estado.modeloAno = e.target.value.trim();
    atualizarResumo();
    ocultarAlerta();
  });

  inputObs.addEventListener("input", (e) => {
    estado.observacao = e.target.value.trim();
  });

  // 6. Atualização do Box de Resumo em Tempo Real
  function atualizarResumo() {
    document.getElementById("resumo-veiculo").textContent = estado.veiculo || "Não selecionado";
    document.getElementById("resumo-modelo").textContent = estado.modeloAno || "Não informado";
    document.getElementById("resumo-servicos").textContent =
      estado.servicosSelecionados.length > 0
        ? estado.servicosSelecionados.join(", ")
        : "Nenhum selecionado";
    document.getElementById("resumo-urgencia").textContent = estado.urgencia;
  }

  // 7. Validação e Disparo para API do WhatsApp
  const alertaBox = document.getElementById("alerta-validacao");
  const btnWhatsapp = document.getElementById("btn-enviar-whatsapp");

  function mostrarAlerta(mensagem, elementoFoco) {
    alertaBox.textContent = mensagem;
    alertaBox.classList.remove("hidden");
    if (elementoFoco) {
      elementoFoco.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function ocultarAlerta() {
    alertaBox.classList.add("hidden");
  }

  btnWhatsapp.addEventListener("click", () => {
    if (estado.servicosSelecionados.length === 0) {
      mostrarAlerta(
        "⚠️ Por favor, selecione pelo menos 1 serviço no Passo 2 antes de enviar.",
        document.getElementById("step-servicos")
      );
      return;
    }

    if (!estado.modeloAno) {
      mostrarAlerta(
        "⚠️ Informe o Modelo e Ano do veículo no Passo 3 para agilizar seu orçamento.",
        inputModelo
      );
      inputModelo.focus();
      return;
    }

    const tipoVeiculoTexto = estado.veiculo ? estado.veiculo : "Não especificado";
    const listaFormatada = estado.servicosSelecionados.map((s) => `• ${s}`).join("\n");
    const obsTexto = estado.observacao ? `\n*Observação:* ${estado.observacao}` : "";

    const mensagemFinal =
      `Olá, equipe *${CONFIG_OFICINA.nomeOficina}*! Vim pelo link de Pré-Orçamento Online:\n\n` +
      `*Veículo:* ${estado.modeloAno} (${tipoVeiculoTexto})\n` +
      `*Prazo:* ${estado.urgencia}\n\n` +
      `*Serviços solicitados:*\n${listaFormatada}${obsTexto}\n\n` +
      `📸 _(Vou anexar agora 2 fotos/vídeo do veículo para agilizar a avaliação)_`;

    const urlWhatsApp = `https://wa.me/${CONFIG_OFICINA.whatsappDestino}?text=${encodeURIComponent(mensagemFinal)}`;
    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
  });
});