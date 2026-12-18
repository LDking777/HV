function downloadPDF() { window.print(); }

if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const en = document.documentElement.lang.startsWith('en');
  const labels = [
    [/clinical|clínica/i,'Telesalud', 'IA clínica · 6 meses · Hasta el 10 dic 2026','Clinical AI · 6 months · Ended Dec 10, 2026'],
    [/DespachaBot/,'DespachaBot','Pedidos por WhatsApp','WhatsApp orders'],
    [/INNOVA/,'ParamoDex','3.er lugar · INNOVA 2026','3rd place · INNOVA 2026'],
    [/Hackathon Manizales/i,'Hackathon Manizales','2.º lugar · Reto de IA','2nd place · AI challenge'],
    [/Nexo IA/i,'Nexo IA','Analítica de IPS','Healthcare analytics'],
    [/1581/,'Diagnóstico 1581','Protección de datos','Data protection'],
    [/Manizales/i,'Manizales','Turismo · DevOps','Tourism · DevOps'],
    [/Ingeniería en Informática/i,en?'Computer Engineering':'Ingeniería en Informática','U. de Caldas · Grado pendiente','U. de Caldas · Degree pending'],
    [/Bootcamp/i,en?'AI Bootcamp':'Bootcamp de IA','159 horas · Talento Tech','159 hours · Talento Tech'],
    [/Bachillerato|High School/i,en?'High School':'Bachillerato','Técnico en Informática','IT technical track']
  ];
  const modal = document.createElement('dialog');
  modal.className = 'cv-detail';
  modal.setAttribute('aria-labelledby','detail-heading');
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = en ? 'Close ×' : 'Cerrar ×';
  close.onclick = () => modal.close();
  modal.onclick = e => { if (e.target === modal) modal.close(); };
  document.body.append(modal);
  const grid = document.createElement('section');
  grid.className = 'portfolio d-print-none';
  const heading = document.createElement('h4');
  heading.textContent = en ? 'Experience, awards and projects' : 'Experiencia, reconocimientos y proyectos';
  grid.append(heading);
  const icons = [
    'M2 12h5l3-8 4 16 3-8h5',
    'M4 4h16v13H9l-5 4z M8 9h8M8 13h5',
    'M2 20 10 4l5 9 3-5 5 12z M7 10l3 2 3-2',
    'M7 3h10v6a5 5 0 0 1-10 0z M7 5H3q0 6 4 6M17 5h4q0 6-4 6M12 14v6M8 21h8',
    'M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
    'M12 2 4 5v6q0 6 8 11 8-5 8-11V5z M9 12l2 2 4-5',
    'M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M9 9a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    'M2 9l10-5 10 5-10 5z M6 11v6q6 4 12 0v-6M22 9v7',
    'M4 5h16v13H4z M2 21h20M10 9l-2 2 2 2M14 9l2 2-2 2',
    'M3 21V8l9-6 9 6v13z M9 21v-8h6v8M11 8h2'
  ];
  document.querySelectorAll('.card-body .card-title').forEach(title => {
    const item = labels.find(([pattern]) => pattern.test(title.textContent));
    if (!item) return;
    const body = title.closest('.card-body');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cv-tile';
    button.setAttribute('aria-haspopup','dialog');
    const name = document.createElement('strong');
    const info = document.createElement('span');
    name.textContent = item[1];
    info.textContent = item[en ? 3 : 2];
    const icon = document.createElement('i');
    icon.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="' + icons[labels.indexOf(item)] + '"/></svg>';
    icon.setAttribute('aria-hidden','true');
    button.append(icon,name,info);
    button.onclick = () => {
      const detail = body.cloneNode(true);
      detail.querySelector('.card-title').id = 'detail-heading';
      modal.replaceChildren(close,detail);
      modal.showModal();
      modal.scrollTop = 0;
    };
    const section = body.closest('section');
    if (labels.indexOf(item) < 7) {
      if (!grid.isConnected) section.before(grid);
      grid.append(button);
      body.closest('.card').classList.add('full-entry');
      section.classList.add('source-section');
    } else {
      body.before(button);
      section.classList.add('tile-grid');
    }
  });
}
