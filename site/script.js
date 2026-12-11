(function () {
  'use strict';

  var copyButtons = document.querySelectorAll('.copy-btn');
  var promptWraps = document.querySelectorAll('.prompt-wrap');
  var status = document.querySelector('.status');

  function setStatus(message) {
    if (status) status.textContent = message || '';
  }

  function decodePrompt(raw) {
    return String(raw || '').split('\\n').join('\n');
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    var ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
    if (!ok) throw new Error('Clipboard copy was blocked.');
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }

    return new Promise(function (resolve, reject) {
      try {
        fallbackCopy(text);
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  function setPromptOpen(wrap, open) {
    var prompt = wrap.querySelector('.prompt');
    var chevron = wrap.querySelector('.prompt-chevron');
    if (!prompt || !chevron) return;

    wrap.classList.toggle('open', open);
    prompt.classList.toggle('open', open);
    prompt.setAttribute('aria-expanded', String(open));
    chevron.setAttribute('aria-expanded', String(open));
    chevron.setAttribute('aria-label', open ? 'Collapse prompt' : 'Expand full prompt');
  }

  Array.prototype.forEach.call(copyButtons, function (button) {
    button.setAttribute('title', 'Copy prompt');
    button.addEventListener('click', function (event) {
      event.stopPropagation();

      var card = button.closest('[data-copy]');
      if (!card) {
        setStatus('Copy unavailable: prompt not found.');
        return;
      }

      var text = decodePrompt(card.getAttribute('data-copy'));
      copyText(text).then(function () {
        button.classList.add('copied');
        button.setAttribute('aria-label', 'Prompt copied');
        button.setAttribute('title', 'Copied');
        setStatus('Prompt copied.');

        window.setTimeout(function () {
          button.classList.remove('copied');
          button.setAttribute('aria-label', 'Copy prompt');
          button.setAttribute('title', 'Copy prompt');
          setStatus('');
        }, 1700);
      }).catch(function () {
        button.setAttribute('title', 'Copy unavailable');
        setStatus('Copy unavailable. Select the prompt text manually.');
      });
    });
  });

  Array.prototype.forEach.call(promptWraps, function (wrap) {
    var prompt = wrap.querySelector('.prompt');
    var chevron = wrap.querySelector('.prompt-chevron');
    if (!prompt || !chevron) return;

    function toggle() {
      setPromptOpen(wrap, !wrap.classList.contains('open'));
    }

    prompt.addEventListener('click', toggle);
    prompt.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
    chevron.addEventListener('click', function (event) {
      event.stopPropagation();
      toggle();
    });
  });
})();
