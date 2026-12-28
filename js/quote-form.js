/* quote-form.js — quote request window, sent to the PIXY quote app */
(function () {
  'use strict';

  var dialog = document.getElementById('quote-dialog');
  if (!dialog) return;

  var STORAGE_KEY = 'pixyQuoteForm';
  var MAX_ITEMS = 10;
  var MAX_PHOTOS = 3;
  var PHOTO_LENGTH = 115000;
  var LINK = /https?:\/\/[A-Za-z0-9\-._~:\/?#\[\]@!$&'()*+,;=%]+/i;
  var FACEBOOK = /^https?:\/\/([\w-]+\.)*(facebook\.com|fb\.com|fb\.me)\/\S*$/i;
  var FIELDS = ['clientName', 'clientContact', 'clientAddress', 'facebookName', 'facebookLink', 'transactionRef'];
  var CHOICES = ['delivery', 'mode', 'speed'];

  var form = document.getElementById('quote-form');
  var list = document.getElementById('quote-items');
  var template = document.getElementById('quote-item-template');
  var submit = document.getElementById('quote-submit');
  var errorText = document.getElementById('quote-error');
  var success = document.getElementById('quote-success');
  var toast = document.getElementById('quote-toast');
  var settings = null;
  var isSending = false;
  var toastTimer;

  function byId(id) { return document.getElementById(id); }

  function formatAr(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Ar';
  }

  function newId() {
    if (window.crypto.randomUUID) return window.crypto.randomUUID();
    return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, function (c) {
      return (+c ^ (window.crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16);
    });
  }

  function emptyState() {
    return {
      submissionId: newId(),
      clientName: '', clientContact: '', clientAddress: '', facebookName: '', facebookLink: '', transactionRef: '',
      delivery: 'pickup', mode: 'air', speed: 'normal',
      items: [{ link: '', photos: [] }]
    };
  }

  // The client often leaves the page to pay: what was typed is kept on the device
  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.items && saved.items.length) return Object.assign(emptyState(), saved);
    } catch (e) { /* storage unavailable */ }
    return emptyState();
  }

  var state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* too large or unavailable: the form still works */ }
  }

  function showError(message, field) {
    errorText.textContent = message || '';
    errorText.hidden = !message;
    if (field) {
      field.focus();
      field.scrollIntoView({ block: 'center' });
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 7000);
  }

  function toJpeg(image, side, quality) {
    var scale = Math.min(1, side / Math.max(image.width, image.height));
    var canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    var context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', quality);
  }

  function compress(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var image = new Image();
      image.onload = function () {
        var side = 1500;
        var result = toJpeg(image, side, 0.75);
        while (result.length > PHOTO_LENGTH && side > 500) {
          side -= 200;
          result = toJpeg(image, side, 0.65);
        }
        URL.revokeObjectURL(url);
        resolve(result);
      };
      image.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('unreadable image'));
      };
      image.src = url;
    });
  }

  function addPhotos(item, files) {
    var room = MAX_PHOTOS - item.photos.length;
    if (files.length > room) showError('3 captures au maximum par article.');
    else showError('');
    return Array.prototype.slice.call(files, 0, room).reduce(function (queue, file) {
      return queue.then(function () {
        return compress(file).then(function (photo) {
          if (item.photos.length < MAX_PHOTOS) item.photos.push(photo);
        }, function () {
          showError('Image illisible : envoyez une capture d’écran (JPG ou PNG).');
        });
      });
    }, Promise.resolve()).then(function () {
      save();
      renderItems();
    });
  }

  function createItem(item, index) {
    var card = template.content.firstElementChild.cloneNode(true);
    card.querySelector('[data-title]').textContent = 'Article ' + (index + 1);
    var remove = card.querySelector('[data-remove]');
    remove.hidden = state.items.length === 1;
    remove.addEventListener('click', function () {
      state.items.splice(index, 1);
      save();
      renderItems();
    });
    var link = card.querySelector('[data-link]');
    link.value = item.link;
    link.addEventListener('input', function () {
      item.link = link.value;
      save();
    });
    // Sharing from Pinduoduo adds text around the address: only the address is kept
    link.addEventListener('change', function () {
      var found = link.value.match(LINK);
      if (found) {
        link.value = item.link = found[0];
        save();
      }
    });
    var thumbs = card.querySelector('[data-thumbs]');
    item.photos.forEach(function (photo, position) {
      var thumb = document.createElement('div');
      thumb.className = 'quote__thumb';
      var image = document.createElement('img');
      image.src = photo;
      image.alt = 'Capture ' + (position + 1);
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = '×';
      button.setAttribute('aria-label', 'Retirer la capture ' + (position + 1));
      button.addEventListener('click', function () {
        item.photos.splice(position, 1);
        save();
        renderItems();
      });
      thumb.append(image, button);
      thumbs.append(thumb);
    });
    var picker = card.querySelector('[data-picker]');
    picker.hidden = item.photos.length >= MAX_PHOTOS;
    var input = picker.querySelector('input');
    input.addEventListener('change', function () { addPhotos(item, input.files); });
    thumbs.append(picker);
    return card;
  }

  function renderItems() {
    list.replaceChildren.apply(list, state.items.map(createItem));
    byId('quote-add-item').hidden = state.items.length >= MAX_ITEMS;
  }

  function renderChoices() {
    CHOICES.forEach(function (name) {
      form.querySelector('input[name="' + name + '"][value="' + state[name] + '"]').checked = true;
    });
    byId('quote-speed').hidden = state.mode !== 'air';
    byId('quote-pickup').hidden = state.delivery !== 'pickup';
    byId('quote-address-label').textContent = state.delivery === 'delivery' ? 'Adresse de livraison' : 'Adresse (facultatif)';
  }

  function fill() {
    FIELDS.forEach(function (name) { form.elements[name].value = state[name]; });
    renderChoices();
    renderItems();
  }

  function renderSettings() {
    var isOpen = Boolean(settings && settings.isOpen);
    byId('quote-fee').textContent = isOpen ? formatAr(settings.feeAr) : '—';
    byId('quote-payment').textContent = isOpen ? settings.paymentInfo : '';
    byId('quote-pay-steps').hidden = !isOpen;
    submit.disabled = !isOpen || isSending;
  }

  function loadSettings() {
    byId('quote-closed').hidden = true;
    fetch(window.PIXY_API_URL + '/api/public/config')
      .then(function (response) {
        if (!response.ok) throw new Error('unavailable');
        return response.json();
      })
      .then(function (result) {
        settings = result;
        byId('quote-closed').hidden = result.isOpen;
        renderSettings();
      })
      .catch(function () {
        settings = null;
        byId('quote-closed').hidden = false;
        renderSettings();
      });
  }

  function findProblem() {
    var link = state.facebookLink.trim();
    if (state.clientName.trim().length < 2) return ['Indiquez votre nom.', 'clientName'];
    if (state.clientContact.trim().length < 6) return ['Indiquez un numéro pour vous joindre.', 'clientContact'];
    if (state.delivery === 'delivery' && state.clientAddress.trim().length < 3) {
      return ['Indiquez l’adresse de livraison.', 'clientAddress'];
    }
    if (state.facebookName.trim().length < 2) return ['Indiquez le nom de votre compte Facebook.', 'facebookName'];
    if (link && !FACEBOOK.test(normalizeFacebook(link))) {
      return ['Le lien Facebook n’est pas valide. Vous pouvez aussi laisser ce champ vide.', 'facebookLink'];
    }
    for (var i = 0; i < state.items.length; i += 1) {
      if (!LINK.test(state.items[i].link)) {
        return ['Article ' + (i + 1) + ' : collez le lien de l’article.', list.children[i].querySelector('[data-link]')];
      }
    }
    if (state.transactionRef.trim().length < 4) {
      return ['Payez les frais de devis puis saisissez la référence de la transaction.', 'transactionRef'];
    }
    return null;
  }

  function normalizeFacebook(link) {
    var value = link.trim();
    return value && !/^https?:\/\//i.test(value) ? 'https://' + value : value;
  }

  function toBody() {
    return {
      submissionId: state.submissionId,
      clientName: state.clientName.trim(),
      clientContact: state.clientContact.trim(),
      clientAddress: state.clientAddress.trim(),
      facebookName: state.facebookName.trim(),
      facebookLink: normalizeFacebook(state.facebookLink),
      delivery: state.delivery,
      mode: state.mode,
      speed: state.speed,
      feeAr: settings.feeAr,
      transactionRef: state.transactionRef.trim(),
      items: state.items.map(function (item) {
        return { link: item.link.match(LINK)[0], photos: item.photos };
      })
    };
  }

  var MESSAGES = {
    409: 'Cette référence de transaction a déjà servi : un devis = un paiement.',
    412: 'Le montant des frais de devis a changé. Vérifiez-le puis validez à nouveau.',
    429: 'Trop de demandes en ce moment, réessayez dans une heure.',
    503: 'Les demandes en ligne sont fermées pour le moment.'
  };

  function send() {
    var problem = findProblem();
    if (problem) {
      showError(problem[0], typeof problem[1] === 'string' ? form.elements[problem[1]] : problem[1]);
      return;
    }
    showError('');
    isSending = true;
    submit.textContent = 'Envoi en cours…';
    renderSettings();

    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 45000);

    fetch(window.PIXY_API_URL + '/api/public/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(toBody()),
      signal: controller.signal
    })
      .then(function (response) {
        if (response.status !== 201) {
          if (response.status === 412) loadSettings();
          throw new Error(MESSAGES[response.status] || 'La demande n’a pas été envoyée. Réessayez.');
        }
        return response.json();
      })
      .then(function (result) {
        state = emptyState();
        save();
        fill();
        byId('quote-reference').textContent = result.reference;
        form.hidden = true;
        success.hidden = false;
        dialog.scrollTop = 0;
        showToast('Envoyé avec succès, votre demande sera traitée d’ici 24h');
      })
      .catch(function (error) {
        var isNetwork = error.name === 'AbortError' || error.name === 'TypeError';
        showError(isNetwork ? 'Connexion impossible. Votre saisie est conservée, réessayez.' : error.message);
      })
      .finally(function () {
        clearTimeout(timeout);
        isSending = false;
        submit.textContent = 'Valider';
        renderSettings();
      });
  }

  form.addEventListener('input', function (event) {
    var name = event.target.name;
    if (FIELDS.indexOf(name) !== -1) state[name] = event.target.value;
    else if (CHOICES.indexOf(name) !== -1) {
      state[name] = event.target.value;
      renderChoices();
    } else return;
    save();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!isSending) send();
  });

  byId('quote-add-item').addEventListener('click', function () {
    state.items.push({ link: '', photos: [] });
    save();
    renderItems();
    list.lastElementChild.querySelector('[data-link]').focus();
  });

  byId('quote-copy').addEventListener('click', function () {
    var button = this;
    navigator.clipboard.writeText(byId('quote-reference').textContent).then(function () {
      button.textContent = 'Référence copiée';
    });
  });

  document.querySelectorAll('[data-quote]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      form.hidden = false;
      success.hidden = true;
      byId('quote-copy').textContent = 'Copier la référence';
      showError('');
      dialog.showModal();
      dialog.scrollTop = 0;
      loadSettings();
    });
  });

  dialog.querySelectorAll('[data-close]').forEach(function (button) {
    button.addEventListener('click', function () { dialog.close(); });
  });

  fill();
  renderSettings();
})();
