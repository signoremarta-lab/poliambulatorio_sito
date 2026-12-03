'use strict';

const doctorBookingDemo = {
  exampleTimes: ['09:00', '10:00', '11:00', '12:00'],

  dates() {
    const parts = new Intl.DateTimeFormat('it-IT', {
      timeZone: 'Europe/Rome', year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(new Date());
    const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
    return Array.from({ length: 21 }, (_, index) => new Date(Date.UTC(year, month - 1, day + index + 1)));
  },

  times(serviceIndex, dateIndex) {
    if (serviceIndex === 0 && dateIndex < 3) return this.exampleTimes;
    return this.exampleTimes.filter((_, index) => index !== (serviceIndex + dateIndex) % this.exampleTimes.length);
  },

  async submit() {
    return 'Prenotazione confermata';
  }
};

function initDoctorBooking(form, services) {
  const service = form.querySelector('#doctor-service');
  const days = form.querySelector('.doctor-days');
  const times = form.querySelector('.doctor-times');
  const [previous, next] = form.querySelectorAll('.doctor-day-arrow');
  const submit = form.querySelector('.doctor-submit');
  const confirmation = form.querySelector('.doctor-confirmation');
  const errors = form.querySelector('#doctor-errors');
  const privacy = form.querySelector('#doctor-privacy');
  const requiredFields = form.querySelectorAll('.doctor-field :required');
  const dates = doctorBookingDemo.dates();
  const datesPerPage = 3;
  const dateFormat = new Intl.DateTimeFormat('it-IT', {
    timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  let pageStart = 0;
  let selectedDate = null;
  let selectedTime = '';
  let locked = false;

  service.append(...services.map((name, index) => new Option(name, String(index))));

  function choiceButton(value, selected) {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = value;
    button.setAttribute('aria-pressed', String(selected));
    return button;
  }

  function updateSelection(group, selected) {
    for (const button of group.children) {
      button.setAttribute('aria-pressed', String(button.value === selected));
    }
  }

  function renderDays() {
    const visibleDates = dates.slice(pageStart, pageStart + datesPerPage);
    days.replaceChildren(...visibleDates.map((date, offset) => {
      const index = pageStart + offset;
      const button = choiceButton(String(index), index === selectedDate);
      button.setAttribute('aria-label', dateFormat.format(date));
      for (const { type, value } of dateFormat.formatToParts(date)) {
        if (!['weekday', 'day', 'month'].includes(type)) continue;
        const part = document.createElement(type === 'day' ? 'strong' : 'span');
        part.textContent = value;
        button.append(part);
      }
      return button;
    }));
    previous.setAttribute('aria-disabled', String(pageStart === 0));
    next.setAttribute('aria-disabled', String(pageStart + datesPerPage >= dates.length));
  }

  function renderTimes() {
    const canChooseTime = service.value !== '' && selectedDate !== null;
    const availableTimes = canChooseTime
      ? doctorBookingDemo.times(Number(service.value), selectedDate)
      : doctorBookingDemo.exampleTimes;
    times.replaceChildren(...availableTimes.map(time => {
      const button = choiceButton(time, time === selectedTime);
      button.textContent = time;
      button.disabled = !canChooseTime;
      return button;
    }));
  }

  function validate(focusFirst = false) {
    const issues = new Map();
    for (const field of requiredFields) {
      const label = field.labels[0].textContent.trim().replace(/\*$/, '').toLocaleLowerCase('it');
      if (field === service && !service.value) {
        issues.set(field, 'Seleziona una prestazione.');
      } else if (!field.value.trim()) {
        issues.set(field, `Compila il campo «${label}».`);
      } else if (field.validity.typeMismatch) {
        issues.set(field, 'Inserisci un indirizzo e-mail valido.');
      } else if (field.type === 'tel' && !/^\+?[\d\s().-]*\d[\d\s().-]*$/.test(field.value.trim())) {
        issues.set(field, 'Inserisci un numero di telefono valido.');
      }
    }
    if (selectedDate === null) issues.set(days, 'Seleziona un giorno.');
    if (!selectedTime) issues.set(times, 'Seleziona un orario.');
    if (!privacy.checked) issues.set(privacy, 'Spunta la dichiarazione di lettura dell’Informativa Privacy.');

    for (const control of [...requiredFields, days, times, privacy]) {
      if (issues.has(control)) {
        control.setAttribute('aria-invalid', 'true');
        control.setAttribute('aria-describedby', errors.id);
      } else {
        control.removeAttribute('aria-invalid');
        control.removeAttribute('aria-describedby');
      }
    }
    const message = [...issues.values()].join(' ');
    if (errors.textContent !== message) errors.textContent = message;
    if (focusFirst && issues.size) {
      const firstInvalid = issues.keys().next().value;
      (firstInvalid.querySelector('button:not(:disabled)') || firstInvalid).focus();
    }
    return issues.size === 0;
  }

  function refreshErrors() {
    if (errors.textContent) validate();
  }

  function browseDates(direction) {
    const newStart = pageStart + direction * datesPerPage;
    if (newStart < 0 || newStart >= dates.length) return;
    pageStart = newStart;
    renderDays();
  }

  previous.addEventListener('click', () => browseDates(-1));
  next.addEventListener('click', () => browseDates(1));
  service.addEventListener('change', () => {
    selectedDate = null;
    selectedTime = '';
    updateSelection(days, '');
    renderTimes();
    refreshErrors();
  });
  days.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || selectedDate === Number(button.value)) return;
    selectedDate = Number(button.value);
    selectedTime = '';
    updateSelection(days, button.value);
    renderTimes();
    refreshErrors();
  });
  times.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    selectedTime = button.value;
    updateSelection(times, selectedTime);
    refreshErrors();
  });
  form.addEventListener('input', event => {
    if (event.target !== service) refreshErrors();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (locked || !validate(true)) return;

    locked = true;
    submit.disabled = true;
    let message;
    try {
      message = await doctorBookingDemo.submit();
    } catch {
      locked = false;
      submit.disabled = false;
      errors.textContent = 'Non è stato possibile confermare la prenotazione. Riprova.';
      submit.focus();
      return;
    }
    form.reset();
    pageStart = 0;
    selectedDate = null;
    selectedTime = '';
    renderDays();
    renderTimes();
    form.querySelector('fieldset').disabled = true;
    privacy.disabled = true;
    submit.hidden = true;
    confirmation.textContent = message;
  });

  renderDays();
  renderTimes();
  form.hidden = false;
}
