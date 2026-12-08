/**
 * Reusable prototype form – NOW newsletter, ASK enquiry, ME register / sign-in.
 *
 * Front-end only: validates, shows inline errors plus an error summary, keeps
 * everything the visitor typed, and shows a confirmation state. Nothing is
 * sent, stored or authenticated – each page says so. In production the submit
 * handler posts to the CRM / email / identity service (brief §17–18).
 *
 * Markup (all optional except data-proto-form):
 *   <form data-proto-form data-success="success-id" novalidate>
 *     <div data-error-summary role="alert" hidden></div>
 *     <input name="email" type="email" required data-message="…">
 *     <input name="units" inputmode="numeric" data-type="int">          whole number ≥ 1 when filled
 *     <input type="radio" name="audience" value="…" required>           radio groups
 *     <select name="enquiry" data-prefill-param="enquiry">               value from ?enquiry=
 *     <input type="file" name="plans" data-file-list="list-id" accept=".pdf">
 *     <p class="field__error" data-error-for="email"></p>
 *   </form>
 *   <div id="success-id" hidden>
 *     <span data-ref></span>  <span data-echo="email"></span>
 *     <button data-proto-back>Edit</button>  <button data-proto-reset>Start again</button>
 *   </div>
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INT = /^\d+$/;

const reference = () => {
  const d = new Date();
  const date = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `ADDA-${date}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
};

/** Human-readable value of a named control (option text for selects, file names for files). */
function displayValue(form, name) {
  const el = form.elements.namedItem(name);
  if (!el) return '';
  if (el instanceof RadioNodeList) {
    const checked = [...el].find((r) => r.checked);
    return checked ? (checked.closest('label')?.querySelector('strong')?.textContent || checked.value) : '';
  }
  if (el.tagName === 'SELECT') return el.value ? el.options[el.selectedIndex].text : '';
  if (el.type === 'file') return [...el.files].map((f) => f.name).join(', ');
  if (el.type === 'checkbox') return el.checked ? 'Yes' : 'No';
  if (el.type === 'month' && el.value) {
    const [y, m] = el.value.split('-').map(Number);
    return new Intl.DateTimeFormat('en-IE', { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1));
  }
  return el.value.trim();
}

export function initProtoForms() {
  const params = new URLSearchParams(window.location.search);

  document.querySelectorAll('[data-proto-form]').forEach((form) => {
    const success = document.getElementById(form.dataset.success);
    const summary = form.querySelector('[data-error-summary]');

    /* Prefill from the URL (e.g. /ask/?enquiry=visit) – only valid option values */
    form.querySelectorAll('[data-prefill-param]').forEach((el) => {
      const value = params.get(el.dataset.prefillParam);
      if (!value) return;
      if (el.tagName === 'SELECT' && [...el.options].some((o) => o.value === value)) el.value = value;
      if (el.type === 'radio' && el.value === value) el.checked = true;
    });

    const errorEl = (name) => form.querySelector(`[data-error-for="${name}"]`);
    const setError = (name, message) => {
      const err = errorEl(name);
      if (err) err.textContent = message;
      form.querySelectorAll(`[name="${name}"]`).forEach((el) => el.setAttribute('aria-invalid', message ? 'true' : 'false'));
    };

    const validate = () => {
      const problems = [];
      const seen = new Set();
      form.querySelectorAll('input, select, textarea').forEach((el) => {
        if (!el.name || el.disabled || seen.has(el.name)) return;
        seen.add(el.name);
        let message = '';
        if (el.type === 'radio') {
          const group = [...form.querySelectorAll(`[name="${el.name}"]`)];
          const required = group.some((r) => r.required);
          if (required && !group.some((r) => r.checked)) message = group.find((r) => r.dataset.message)?.dataset.message || 'Choose an option.';
        } else {
          const value = el.type === 'checkbox' ? el.checked : el.type === 'file' ? el.files.length : el.value.trim();
          if (el.required && !value) message = el.dataset.message || 'This field is required.';
          else if (el.type === 'email' && value && !EMAIL.test(value)) message = 'Enter a valid email address.';
          else if (el.dataset.type === 'int' && value && !(INT.test(value) && Number(value) >= 1)) message = 'Enter a whole number of 1 or more.';
          else if (el.type === 'file' && value && el.accept && [...el.files].some((f) => !/\.pdf$/i.test(f.name))) message = 'Only PDF files are accepted.';
        }
        setError(el.name, message);
        if (message) problems.push({ el, message });
      });

      if (summary) {
        summary.hidden = !problems.length;
        if (problems.length) {
          summary.innerHTML = '';
          const title = document.createElement('p');
          title.textContent = problems.length === 1 ? 'Please correct 1 field:' : `Please correct ${problems.length} fields:`;
          const list = document.createElement('ul');
          problems.forEach(({ el, message }) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            const target = el.type === 'radio' ? form.querySelector(`[name="${el.name}"]`) : el;
            if (!target.id) target.id = `f-${el.name}`;
            a.href = `#${target.id}`;
            const label = form.querySelector(`label[for="${target.id}"]`) || target.closest('fieldset')?.querySelector('legend');
            a.textContent = `${(label?.firstChild?.textContent || el.name).trim()} – ${message}`;
            a.addEventListener('click', (e) => { e.preventDefault(); target.focus(); });
            li.append(a);
            list.append(li);
          });
          summary.append(title, list);
        }
      }
      problems[0]?.el.focus();
      return !problems.length;
    };

    /* Clear an error as soon as the visitor fixes the field */
    form.addEventListener('input', (event) => {
      if (event.target.name && event.target.type !== 'file') setError(event.target.name, '');
    });
    form.addEventListener('change', (event) => {
      const el = event.target;
      if (!el.name) return;
      if (['checkbox', 'radio', 'file'].includes(el.type) || el.tagName === 'SELECT') setError(el.name, '');
      if (el.type === 'file' && el.dataset.fileList) {
        const list = document.getElementById(el.dataset.fileList);
        if (list) {
          list.innerHTML = '';
          [...el.files].forEach((f) => {
            const li = document.createElement('li');
            const name = document.createElement('span');
            name.textContent = f.name;
            const size = document.createElement('span');
            size.textContent = `${(f.size / 1024 / 1024).toFixed(1)} MB`;
            li.append(name, size);
            list.append(li);
          });
        }
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validate() || !success) return;
      success.querySelectorAll('[data-ref]').forEach((el) => (el.textContent = reference()));
      success.querySelectorAll('[data-echo]').forEach((el) => {
        const text = displayValue(form, el.dataset.echo);
        el.textContent = text || 'Not provided';
        el.classList.toggle('is-empty', !text);
      });
      form.hidden = true;
      success.hidden = false;
      success.querySelector('h2, h3')?.focus();
    });

    /* Back to the form with everything still filled in */
    success?.querySelectorAll('[data-proto-back]').forEach((btn) =>
      btn.addEventListener('click', () => {
        success.hidden = true;
        form.hidden = false;
        form.querySelector('input:not([type="hidden"]), select, textarea')?.focus();
      })
    );

    /* Start again with an empty form */
    success?.querySelectorAll('[data-proto-reset]').forEach((btn) =>
      btn.addEventListener('click', () => {
        form.reset();
        form.querySelectorAll('[data-file-list]').forEach((input) => {
          const list = document.getElementById(input.dataset.fileList);
          if (list) list.innerHTML = '';
        });
        if (summary) summary.hidden = true;
        success.hidden = true;
        form.hidden = false;
        form.querySelector('input, select, textarea')?.focus();
      })
    );
  });
}
