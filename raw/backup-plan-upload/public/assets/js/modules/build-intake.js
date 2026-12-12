/**
 * ADDA-BUILD project intake (Website Brief §07–08, launch functionality):
 * 1 Project (audience, project type) → 2 Design (approved design or PDF plans)
 * → 3 Specification (county, units, target date, requirements) → 4 Review
 * (summary, contact, continue to NOMICS or request a quote).
 *
 * Front-end prototype: validation, live summary and a confirmation state.
 * Nothing is uploaded, sent or stored (stated on the page). The production
 * version connects to the CRM / private file storage (brief §18).
 *
 * Query parameters: ?audience=developer|architect|homeowner  ?route=upload|development
 */

const LABELS = {
  audience: { developer: 'Developer', architect: 'Architect', homeowner: 'Homeowner' },
  start: { design: 'Approved design', upload: 'Own plans (PDF upload)', advice: 'Not sure yet – advice requested' },
};

export function initBuildIntake() {
  const form = document.querySelector('[data-intake]');
  if (!form) return;

  const steps = [...form.querySelectorAll('[data-step]')];
  const tabs = [...form.querySelectorAll('[data-step-tab]')];
  const backBtn = form.querySelector('[data-back]');
  const nextBtn = form.querySelector('[data-next]');
  const submitBtn = form.querySelector('[data-submit]');
  const confirm = document.querySelector('[data-intake-confirm]');
  const fileInput = form.querySelector('[data-file-input]');
  const fileList = form.querySelector('[data-file-list]');
  const uploadBlock = form.querySelector('[data-upload-block]');
  const nomicsLinks = document.querySelectorAll('[data-nomics-link]');
  let current = 1;
  let reached = 1;

  const field = (name) => form.elements.namedItem(name);
  const value = (name) => {
    const el = field(name);
    if (!el) return '';
    if (el instanceof RadioNodeList) return el.value;
    return el.value.trim();
  };

  /* ---------- summary ---------- */
  const summaryValue = (key) => {
    switch (key) {
      case 'audience': return LABELS.audience[value('audience')] || '';
      case 'projectType': {
        const sel = field('projectType');
        return sel && sel.value ? sel.options[sel.selectedIndex].text : '';
      }
      case 'start': {
        const start = value('start');
        const files = fileInput?.files?.length;
        return start ? LABELS.start[start] + (start === 'upload' && files ? ` · ${files} file${files > 1 ? 's' : ''}` : '') : '';
      }
      case 'county': return value('county');
      case 'units': return value('units');
      case 'targetDate': {
        const v = value('targetDate');
        if (!v) return '';
        const [y, m] = v.split('-').map(Number);
        return new Intl.DateTimeFormat('en-IE', { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1));
      }
      case 'requirements': return value('requirements');
      default: return '';
    }
  };

  const updateSummary = () => {
    document.querySelectorAll('[data-summary]').forEach((dd) => {
      const text = summaryValue(dd.dataset.summary);
      dd.textContent = text || 'Not provided yet';
      dd.classList.toggle('is-empty', !text);
    });
    const units = value('units');
    nomicsLinks.forEach((link) => {
      link.href = /^\d+$/.test(units) && Number(units) > 0 ? `/nomics/?units=${units}` : '/nomics/';
    });
    if (uploadBlock) uploadBlock.hidden = value('start') !== 'upload';
  };

  /* ---------- validation ---------- */
  const setError = (name, message) => {
    const err = form.querySelector(`[data-error-for="${name}"]`);
    if (err) err.textContent = message;
    const el = field(name);
    const targets = el instanceof RadioNodeList ? [...el] : el ? [el] : [];
    targets.forEach((t) => t.setAttribute('aria-invalid', message ? 'true' : 'false'));
  };

  const validateStep = (n) => {
    const step = steps[n - 1];
    const names = [...new Set([...step.querySelectorAll('[data-validate]')].map((el) => el.name))];
    let firstInvalid = null;
    names.forEach((name) => {
      const el = field(name);
      const v = value(name);
      let message = '';
      const ref = el instanceof RadioNodeList ? [...el].find((r) => r.dataset.validate) : el;
      if (ref.dataset.validate.includes('required') && !v) message = ref.dataset.message || 'This field is required.';
      else if (ref.dataset.validate.includes('email') && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) message = 'Enter a valid email address.';
      else if (ref.dataset.validate.includes('units') && v && !(/^\d+$/.test(v) && Number(v) >= 1)) message = 'Enter a whole number of 1 or more.';
      setError(name, message);
      if (message && !firstInvalid) firstInvalid = ref;
    });
    if (n === 2 && value('start') === 'upload' && fileInput && fileInput.files.length === 0) {
      setError('plans', 'Choose at least one PDF file, or pick another option.');
      firstInvalid = firstInvalid || fileInput;
    } else if (n === 2) {
      setError('plans', '');
    }
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  };

  /* ---------- navigation ---------- */
  const show = (n, { focus = true } = {}) => {
    current = n;
    reached = Math.max(reached, n);
    steps.forEach((step, i) => (step.hidden = i !== n - 1));
    tabs.forEach((tab, i) => {
      const idx = i + 1;
      if (idx === n) tab.setAttribute('aria-current', 'step');
      else tab.removeAttribute('aria-current');
      tab.classList.toggle('is-complete', idx < reached && idx !== n);
      const btn = tab.querySelector('button');
      btn.disabled = idx > reached;
    });
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === steps.length;
    submitBtn.hidden = n !== steps.length;
    nextBtn.firstChild.textContent = n === steps.length - 1 ? 'Review ' : 'Continue ';
    updateSummary();
    if (focus) steps[n - 1].querySelector('h2')?.focus();
  };

  nextBtn.addEventListener('click', () => {
    if (validateStep(current)) show(current + 1);
  });
  backBtn.addEventListener('click', () => show(current - 1));
  tabs.forEach((tab, i) =>
    tab.querySelector('button').addEventListener('click', () => {
      const target = i + 1;
      if (target <= reached && (target < current || validateStep(current))) show(target);
    })
  );

  form.addEventListener('input', (event) => {
    if (event.target.name) setError(event.target.name, '');
    updateSummary();
  });
  form.addEventListener('change', updateSummary);

  /* ---------- files (listed only – never uploaded in the prototype) ---------- */
  if (fileInput && fileList) {
    const drop = fileInput.closest('.file-drop');
    fileInput.addEventListener('change', () => {
      const files = [...fileInput.files].filter((f) => /\.pdf$/i.test(f.name));
      fileList.innerHTML = '';
      files.forEach((f) => {
        const li = document.createElement('li');
        const name = document.createElement('span');
        name.textContent = f.name;
        const size = document.createElement('span');
        size.textContent = `${(f.size / 1024 / 1024).toFixed(1)} MB`;
        li.append(name, size);
        fileList.append(li);
      });
      if (files.length !== fileInput.files.length) setError('plans', 'Only PDF files are accepted.');
      else setError('plans', '');
      updateSummary();
    });
    ['dragenter', 'dragover'].forEach((t) => drop?.addEventListener(t, () => drop.classList.add('is-dragover')));
    ['dragleave', 'drop'].forEach((t) => drop?.addEventListener(t, () => drop.classList.remove('is-dragover')));
  }

  /* ---------- submit (prototype confirmation) ---------- */
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateStep(current)) return;
    const d = new Date();
    const ref = `ADDA-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    confirm.querySelector('[data-ref]').textContent = ref;
    form.hidden = true;
    confirm.hidden = false;
    confirm.querySelector('h2')?.focus();
    window.scrollTo({ top: confirm.getBoundingClientRect().top + window.scrollY - 120 });
  });

  confirm?.querySelector('[data-restart]')?.addEventListener('click', () => {
    form.reset();
    if (fileList) fileList.innerHTML = '';
    reached = 1;
    confirm.hidden = true;
    form.hidden = false;
    show(1);
  });

  /* ---------- presets from the URL ---------- */
  const params = new URLSearchParams(window.location.search);
  const audience = params.get('audience');
  if (audience && LABELS.audience[audience]) field('audience').value = audience;
  const route = params.get('route');
  if (route === 'upload') field('start').value = 'upload';
  if (route === 'development') {
    if (!audience) field('audience').value = 'developer';
    const type = field('projectType');
    if (type) type.value = 'development';
  }

  show(1, { focus: false });
}
