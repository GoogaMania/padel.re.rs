(function () {
  // Kalkulator cene
  var calc = document.getElementById('calc');
  if (calc) {
    var fmt = function (n) { return n.toLocaleString('de-DE') + ' €'; };
    var update = function () {
      var model = +document.getElementById('c-model').value;
      var turf = +document.getElementById('c-turf').value;
      var light = +document.getElementById('c-light').value;
      var qty = Math.max(1, Math.min(20, +document.getElementById('c-qty').value || 1));
      var inst = document.getElementById('c-inst').checked ? +calc.dataset.install : 0;
      document.getElementById('c-total').textContent = fmt((model + turf + light + inst) * qty);
    };
    calc.addEventListener('input', update);
    calc.addEventListener('change', update);
    update();
  }

  // Lightbox galerija
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-lightbox]');
    if (!a) return;
    e.preventDefault();
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<img alt="">';
    box.firstChild.src = a.href;
    box.addEventListener('click', function () { box.remove(); });
    document.addEventListener('keydown', function esc(ev) {
      if (ev.key === 'Escape') { box.remove(); document.removeEventListener('keydown', esc); }
    });
    document.body.appendChild(box);
  });

  // Forma za upit: otvara mejl program (bez servera, radi na GitHub Pages)
  var form = document.getElementById('qform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.ime.value.trim() || !f.tel.value.trim()) {
        alert('Unesite ime i telefon.');
        return;
      }
      var body = 'Ime: ' + f.ime.value + '\nTelefon: ' + f.tel.value + '\nModel: ' + f.model.value + '\n\n' + f.poruka.value;
      location.href = 'mailto:mail@re.rs?subject=' + encodeURIComponent('Upit za padel teren: ' + f.model.value) + '&body=' + encodeURIComponent(body);
    });
  }
})();
