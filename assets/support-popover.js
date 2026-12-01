// Кнопка с иконкой рубля раскрывает таблицу пакетов часов поддержки со скидкой.
// Работает на страницах, где есть [data-price-pop] и связанный блок по aria-controls.
(function () {
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-price-pop]'));
  if (!triggers.length) return;

  function panelOf(trigger) {
    var id = trigger.getAttribute('aria-controls');
    return id ? document.getElementById(id) : null;
  }

  function close(trigger) {
    var panel = panelOf(trigger);
    if (!panel) return;
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
  }

  function closeAll() {
    triggers.forEach(close);
  }

  triggers.forEach(function (trigger) {
    var panel = panelOf(trigger);
    if (!panel) return;
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      var willOpen = panel.hidden;
      closeAll();
      if (!willOpen) return;
      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      var first = panel.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    });
  });

  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-price-pop]') || event.target.closest('.price-pop')) return;
    closeAll();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    triggers.forEach(function (trigger) {
      var panel = panelOf(trigger);
      if (!panel || panel.hidden) return;
      close(trigger);
      trigger.focus();
    });
  });
})();
