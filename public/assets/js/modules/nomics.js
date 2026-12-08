/**
 * ADDA-NOMICS calculator (Website Brief §09).
 *
 *   Direct   = units × saving per unit
 *   Finance  = average capital × annual rate / 100 × weeks / 52
 *   Combined = direct + finance
 *
 * Acceptance test (brief §20): 100 homes, €5,000, 8 weeks, €10m, 6 % → €592,308 (rounded).
 *
 * Content rule (approved): inputs start EMPTY. The brief's example values are only
 * loaded on request ("Load illustrative example") and are then flagged as illustrative,
 * never as confirmed ADDA figures. Editing any value switches back to "your assumptions".
 *
 * Reusable: initNomicsCalculator(formElement) works for any form with the same data attributes.
 */

const currency = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

const STATUS = {
  empty: 'Enter all five assumptions to see potential results.',
  incomplete: 'Complete the remaining assumptions to see potential results.',
  invalid: 'Check the highlighted values.',
  example: 'Illustrative results from example values – not confirmed ADDA figures. No guaranteed savings.',
  user: 'Potential results based on your assumptions – indicative only, no guaranteed savings.',
};

/** Pure calculation – exported for testing and for the future full calculator page. */
export function calculateSavings({ units, saving, weeks, capital, rate }) {
  const direct = units * saving;
  const finance = ((capital * rate) / 100) * (weeks / 52);
  return { direct, finance, total: direct + finance };
}

const parse = (raw) => {
  const cleaned = String(raw).replace(/[€,%\s]/g, '');
  if (cleaned === '') return null; // empty – not an error
  return /^-?\d*\.?\d+$/.test(cleaned) ? Number(cleaned) : NaN;
};

const formatInput = (value, decimals) =>
  new Intl.NumberFormat('en-IE', { maximumFractionDigits: decimals }).format(value);

export function initNomicsCalculator(form) {
  const inputs = [...form.querySelectorAll('[data-calc-input]')];
  const outputs = {
    direct: form.querySelector('[data-calc-out="direct"]'),
    finance: form.querySelector('[data-calc-out="finance"]'),
    total: form.querySelector('[data-calc-out="total"]'),
  };
  const status = form.querySelector('[data-calc-status]');
  const flag = form.querySelector('[data-calc-flag]');
  const exampleBtn = form.querySelector('[data-calc-example]');
  const rangeFor = (key) => form.querySelector(`[data-calc-range="${key}"]`);
  const errorFor = (key) => form.querySelector(`[data-calc-error="${key}"]`);
  let exampleMode = false;

  const paintRange = (range) => {
    const min = Number(range.min);
    const max = Number(range.max);
    const pct = ((Number(range.value) - min) / (max - min)) * 100;
    range.style.setProperty('--fill', `${Math.min(100, Math.max(0, pct))}%`);
  };

  const readAll = () => {
    const values = {};
    let invalid = false;
    let missing = 0;
    inputs.forEach((input) => {
      const key = input.dataset.calcInput;
      const value = parse(input.value);
      const min = Number(input.dataset.min ?? 0);
      let message = '';
      if (value === null) missing += 1;
      else if (Number.isNaN(value)) message = 'Enter a number.';
      else if (value < min) message = 'Enter a value of 0 or more.';
      input.closest('.calc__input')?.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      const error = errorFor(key);
      if (error) error.textContent = message;
      if (message) invalid = true;
      values[key] = value;
    });
    return { values, invalid, missing };
  };

  const setStatus = (key) => {
    if (status) status.textContent = STATUS[key];
    form.dataset.calcState = key;
  };

  const render = () => {
    const { values, invalid, missing } = readAll();
    if (flag) flag.hidden = !exampleMode;
    if (invalid || missing) {
      Object.values(outputs).forEach((out) => out && (out.textContent = '—'));
      setStatus(invalid ? 'invalid' : missing === inputs.length ? 'empty' : 'incomplete');
      return;
    }
    const result = calculateSavings(values);
    outputs.direct.textContent = currency.format(Math.round(result.direct));
    outputs.finance.textContent = currency.format(Math.round(result.finance));
    outputs.total.textContent = currency.format(Math.round(result.total));
    setStatus(exampleMode ? 'example' : 'user');
  };

  const setInput = (input, value) => {
    input.value = formatInput(value, Number(input.dataset.decimals ?? 0));
  };

  const syncRange = (input) => {
    const range = rangeFor(input.dataset.calcInput);
    if (!range) return;
    const value = parse(input.value);
    range.value = String(
      value === null || Number.isNaN(value)
        ? range.min
        : Math.min(Number(range.max), Math.max(Number(range.min), value))
    );
    paintRange(range);
  };

  const clearAll = () => {
    exampleMode = false;
    inputs.forEach((input) => {
      input.value = '';
      syncRange(input);
    });
    render();
  };

  const loadExample = () => {
    exampleMode = true;
    inputs.forEach((input) => {
      setInput(input, Number(input.dataset.example));
      syncRange(input);
    });
    render();
  };

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      exampleMode = false;
      syncRange(input);
      render();
    });
    input.addEventListener('blur', () => {
      const value = parse(input.value);
      if (value !== null && !Number.isNaN(value) && value >= 0) setInput(input, value);
    });
    input.addEventListener('focus', () => input.select());

    const range = rangeFor(input.dataset.calcInput);
    range?.addEventListener('input', () => {
      exampleMode = false;
      setInput(input, Number(range.value));
      paintRange(range);
      render();
    });
  });

  exampleBtn?.addEventListener('click', loadExample);

  form.addEventListener('reset', (event) => {
    event.preventDefault();
    clearAll();
  });

  form.addEventListener('submit', (event) => event.preventDefault());

  clearAll(); // approved default: empty inputs
}
