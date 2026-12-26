/* The contact forms: checks the fields, sends, then says what happened. Without JavaScript the form still posts. */

for (const form of document.querySelectorAll<HTMLFormElement>('[data-form]')) {
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const label = button.textContent!;
  const failure = form.querySelector<HTMLElement>('[data-error]')!;
  const done = form.parentElement!.querySelector<HTMLElement>('[data-done]')!;
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.field input, .field textarea')];

  const check = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const empty = field.required && !field.value.trim();
    const text = empty ? form.dataset.required! : field.validity.valid ? '' : form.dataset.invalid!;
    let note = field.parentElement!.querySelector<HTMLElement>('.field__error');
    if (text && !note) {
      note = document.createElement('span');
      note.className = 'field__error';
      note.id = `${field.id}-error`;
      field.after(note);
      field.setAttribute('aria-describedby', note.id);
    }
    if (note) note.textContent = text;
    field.setAttribute('aria-invalid', String(!!text));
    return !text;
  };
  for (const field of fields) field.addEventListener('input', () => field.getAttribute('aria-invalid') === 'true' && check(field));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    failure.hidden = true;
    const wrong = fields.filter((field) => !check(field));
    if (wrong.length) return wrong[0].focus();

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    button.disabled = true;
    button.textContent = button.dataset.sending!;
    const sent = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15000),
    }).then((r) => r.ok, () => false);
    button.disabled = false;
    button.textContent = label;

    if (sent) {
      form.hidden = true;
      done.hidden = false;
      done.focus();
      return;
    }
    // Nothing is lost: the same message, ready to go by email.
    const body = [data.message, data.link, data.name].filter(Boolean).join('\n\n');
    failure.querySelector('a')!.href = `mailto:${form.dataset.emails}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    failure.hidden = false;
  });
}

// "Apply for this role" selects the role in the form.
for (const link of document.querySelectorAll<HTMLElement>('[data-pick]')) {
  link.addEventListener('click', () => {
    const choice = document.querySelector<HTMLInputElement>(`[data-choice="${link.dataset.pick}"]`);
    if (choice) choice.checked = true;
  });
}

// A link to a role (careers/#design) opens it.
const openRole = () => {
  const role = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (role instanceof HTMLDetailsElement) {
    role.open = true;
    role.scrollIntoView();
  }
};
openRole();
addEventListener('hashchange', openRole);
