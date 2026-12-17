(function () {
  'use strict';
  const mainOrder = document.getElementById('wa-order-btn');
  if (!mainOrder) return;
  const stickyOrder = document.querySelector('.mobile-sticky-cta__btn--wa');
  const variantBlock = document.getElementById('size-variant-block');
  const right = document.getElementById('eye-power-right');
  const left = document.getElementById('eye-power-left');
  const same = document.getElementById('eye-power-same');
  const phone = mainOrder.dataset.waPhone;
  const base = mainOrder.dataset.baseMessage;
  if (!phone || !base) return;

  function update() {
    const message = [base];
    const variant = variantBlock && variantBlock.querySelector('.variant-option.is-selected');
    if (variant) {
      if (variant.dataset.size) message.push('Size: ' + variant.dataset.size);
      if (variant.dataset.price && /^\d+$/.test(variant.dataset.price)) {
        message.push('Listed price: PKR ' + Number(variant.dataset.price).toLocaleString('en-US'));
      }
    }
    if (right && left) {
      message.push('Selected powers (please confirm availability):');
      message.push('Right Eye (OD): ' + right.value);
      message.push('Left Eye (OS): ' + left.value);
    }
    const href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message.join('\n'));
    mainOrder.href = href;
    if (stickyOrder) stickyOrder.href = href;
  }

  if (right && left) {
    right.addEventListener('change', function () {
      if (same && same.checked) left.value = right.value;
      update();
    });
    left.addEventListener('change', function () {
      if (same && same.checked && left.value !== right.value) same.checked = false;
      update();
    });
    if (same) same.addEventListener('change', function () {
      if (same.checked) left.value = right.value;
      update();
    });
  }
  if (variantBlock) variantBlock.addEventListener('click', update);
  window.addEventListener('pageshow', update);
  update();
})();
