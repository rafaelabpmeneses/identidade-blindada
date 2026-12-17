// Configuração do sistema de pedidos — Rafaela Meneses
// RM_API: endereço do Apps Script publicado (aplicativo da Web). Vazio = pedidos seguem só pelo WhatsApp.
window.RM_API = 'https://script.google.com/macros/s/AKfycbzq_NPqqS_3Loa_SCc_7FwpWQHXKel0qtDHKPSomNEhtIvzSvuKWDQWgWC3Ten_K5HJ/exec';
window.RM_CFG = {
  whatsapp: '5581981180171',
  pix: { chave: '50306763000133', nome: 'RAFAELA MENESES BRANDING', cidade: 'RECIFE', banco: 'Banco BTG', titular: 'Rafaela Meneses Branding e Audiovisual', cnpj: '50.306.763/0001-33' },
  // Tabela praticada com clientes finais (R$)
  tabela: {
    essencial: { nome: 'Identidade Blindada Essencial', valor: 2900 },
    completo: { nome: 'Identidade Blindada Completo', valor: 7900 },
    producao: { nome: 'Identidade Blindada Completo + produção', valor: 14900 },
    diagnostico: { nome: 'Diagnóstico completo de perfil', valor: 490 },
    manutencao: { nome: 'Manutenção mensal', valor: 990 }
  },
  // Desconto para agências e equipes, pelo número de marcas
  desconto: [ { ate: 2, pct: 30 }, { ate: 5, pct: 35 }, { ate: 9999, pct: 40 } ]
};
