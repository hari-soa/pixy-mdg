/* order-modal.js — "Place an order" modal (stock page) */
(function () {
  'use strict';

  var modal = document.getElementById('order-modal');
  var message = document.getElementById('order-message');
  var copyLabel = document.getElementById('copy-btn-text');
  if (!modal) return;

  function open(itemText) {
    message.value = 'Bonjour Pixy MDG ! Je souhaite commander / réserver : ' + itemText + '. Merci !';
    copyLabel.textContent = 'Copier le message';
    modal.classList.add('is-open');
  }

  function close() {
    modal.classList.remove('is-open');
  }

  function copy() {
    message.select();
    message.setSelectionRange(0, 99999);
    var done = function () {
      copyLabel.textContent = 'Message copié !';
      setTimeout(function () { copyLabel.textContent = 'Copier le message'; }, 2000);
    };
    var fail = function () { copyLabel.textContent = 'Erreur de copie'; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(message.value).then(done, fail);
    } else {
      try { document.execCommand('copy') ? done() : fail(); } catch (e) { fail(); }
    }
  }

  document.querySelectorAll('[data-order]').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn.getAttribute('data-order')); });
  });
  document.querySelectorAll('[data-modal-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  document.getElementById('copy-btn').addEventListener('click', copy);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
