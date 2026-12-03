const productListElement = document.querySelector('#product-list');
const searchElement = document.querySelector('#search');
const resultCountElement = document.querySelector('#result-count');

const dialogElement = document.querySelector('#product-dialog');
const dialogTitleElement = document.querySelector('#dialog-title');
const dialogImageElement = document.querySelector('#dialog-image');
const dialogDescriptionElement = document.querySelector('#dialog-description');
const dialogCloseElement = document.querySelector('#dialog-close');

const signupForm = document.querySelector('#signup-form');
const formSuccessElement = document.querySelector('#form-success');

let products = [];
const savedProductIds = new Set();
let lastDialogTrigger = null;

function renderProducts(filteredProducts) {
  productListElement.innerHTML = '';

  filteredProducts.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const title = document.createElement('h3');
    title.textContent = product.name;

    const image = document.createElement('img');
    image.src = product.image;
    image.alt = product.alt;

    const actions = document.createElement('div');
    actions.className = 'product-actions';

    const saveButton = document.createElement('button');
    saveButton.className = 'icon-btn';
    saveButton.type = 'button';
    const saved = savedProductIds.has(product.id);
    saveButton.textContent = saved ? '♥' : '♡';
    saveButton.setAttribute('aria-pressed', String(saved));
    saveButton.setAttribute('aria-label', `Save ${product.name}`);

    saveButton.addEventListener('click', () => {
      const isSaved = !savedProductIds.has(product.id);
      if (isSaved) {
        savedProductIds.add(product.id);
      } else {
        savedProductIds.delete(product.id);
      }
      saveButton.setAttribute('aria-pressed', String(isSaved));
      saveButton.textContent = isSaved ? '♥' : '♡';
    });

    const detailsButton = document.createElement('button');
    detailsButton.className = 'text-btn';
    detailsButton.type = 'button';
    detailsButton.textContent = 'View details';
    detailsButton.setAttribute('aria-haspopup', 'dialog');

    detailsButton.addEventListener('click', () => openDialog(product, detailsButton));

    actions.append(detailsButton, saveButton);
    card.append(title, image, actions);
    productListElement.append(card);
  });

  const count = filteredProducts.length;
  resultCountElement.textContent = `${count} product${count === 1 ? '' : 's'} found`;
}

function openDialog(product, trigger) {
  lastDialogTrigger = trigger;
  dialogTitleElement.textContent = product.name;
  dialogImageElement.src = product.image;
  dialogImageElement.alt = product.alt;
  dialogDescriptionElement.textContent = product.description;

  dialogElement.showModal();
  dialogCloseElement.focus();
}

function closeDialog() {
  dialogElement.close();
  if (lastDialogTrigger) {
    lastDialogTrigger.focus();
  }
}

function validateForm() {
  const nameInput = signupForm.querySelector('#name');
  const emailInput = signupForm.querySelector('#email');
  const consentInput = signupForm.querySelector('#consent');
  const skinTypeInput = signupForm.querySelector('input[name="skinType"]:checked');

  const errors = {
    name: '',
    email: '',
    skinType: '',
    consent: '',
  };

  if (!nameInput.value.trim()) {
    errors.name = 'Please enter your name.';
  }

  const hasEmail = emailInput.value.trim();
  const hasEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
  if (!hasEmail || !hasEmailPattern) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!skinTypeInput) {
    errors.skinType = 'Please choose one skin type option.';
  }

  if (!consentInput.checked) {
    errors.consent = 'Please agree before submitting.';
  }

  return errors;
}

function showErrors(errors) {
  ['name', 'email', 'skinType', 'consent'].forEach((field) => {
    const message = errors[field];
    const errorElement = document.querySelector(`#${field}-error`);
    errorElement.textContent = message;

    for (const input of signupForm.querySelectorAll(`[name="${field}"]`)) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', errorElement.id);
      } else {
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
      }
    }
  });
}

async function setup() {
  const response = await fetch('./products.json');
  products = await response.json();
  renderProducts(products);

  searchElement.addEventListener('input', (event) => {
    const term = event.target.value.toLowerCase().trim();
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(term)
    );

    renderProducts(filtered);
  });

  dialogCloseElement.addEventListener('click', closeDialog);

  dialogElement.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog();
  });

  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = validateForm();
    showErrors(errors);

    const hasErrors = Object.values(errors).some(Boolean);
    if (hasErrors) {
      formSuccessElement.textContent = '';
      signupForm.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    formSuccessElement.textContent = 'Thanks! Your sign-up was successful.';
    signupForm.reset();
    showErrors({ name: '', email: '', skinType: '', consent: '' });
  });
}

setup();
