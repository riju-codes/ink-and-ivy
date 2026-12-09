$(function () {
  const rules = {
    fullName: v => v.trim().length >= 2 && /^[A-Za-z' .-]+$/.test(v.trim()) || 'Enter your full name (letters only).',
    email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email, like name@example.com.',
    phone:    v => /^[+\d][\d\s()-]{8,16}$/.test(v.trim()) || 'Enter a valid phone number (9-17 digits).',
    address:  v => v.trim().length >= 5 || 'Enter your street address.',
    city:     v => /^[A-Za-z' .-]{2,}$/.test(v.trim()) || 'Enter your town or city.',
    postcode: v => /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/.test(v.trim()) || 'Enter a valid UK postcode, like SW1A 1AA.',
    delivery: v => v !== '' || 'Choose a delivery option.',
    terms:    (v, $f) => $f.is(':checked') || 'Please tick the box to continue.'
  };

  const cart = (JSON.parse(localStorage.getItem('inkIvyCart')) || [])
    .map(i => ({ book: books.find(b => String(b.id) === String(i.id)), qty: i.qty }))
    .filter(i => i.book);
  const total = cart.reduce((s, i) => s + i.book.price * i.qty, 0);

  const $items = $('#order-items');
  cart.forEach(i => {
    $items.append($('<li>').text(`${i.book.title} x ${i.qty} - £${(i.book.price * i.qty).toFixed(2)}`));
  });
  $('#order-total').text('£' + total.toFixed(2));
  if (!cart.length) {
    $items.append($('<li>').text('Your bag is empty.'));
    $('#place-order').prop('disabled', true);
  }

  function check(name) {
    const $f = $('#' + name);
    const res = rules[name]($f.val(), $f);
    const $err = $('#' + name + '-error');
    if (res === true) {
      $f.removeAttr('aria-invalid').removeClass('invalid');
      $err.text('');
      return null;
    }
    $f.attr('aria-invalid', 'true').addClass('invalid');
    $err.text(res);
    return { name, msg: res };
  }

  $('#checkout-form').on('blur change', 'input, select', function () {
    if (rules[this.id]) check(this.id);
  });

  $('#checkout-form').on('submit', function (e) {
    e.preventDefault();
    const errors = Object.keys(rules).map(check).filter(Boolean);
    const $sum = $('#error-summary');
    if (errors.length) {
      $sum.empty().append($('<p>').text(`Please fix ${errors.length} problem${errors.length > 1 ? 's' : ''}:`));
      const $ul = $('<ul>');
      errors.forEach(er => $ul.append($('<li>').append($('<a>', { href: '#' + er.name, text: er.msg }))));
      $sum.append($ul).prop('hidden', false).focus();
      return;
    }
    $sum.prop('hidden', true);

    const order = {
      id: 'INK-' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      customer: {
        name: $('#fullName').val().trim(), email: $('#email').val().trim(),
        phone: $('#phone').val().trim(), address: $('#address').val().trim(),
        city: $('#city').val().trim(), postcode: $('#postcode').val().trim().toUpperCase()
      },
      delivery: $('#delivery').val(),
      items: cart.map(i => ({ id: i.book.id, title: i.book.title, qty: i.qty, price: i.book.price })),
      total: total
    };
    const orders = JSON.parse(localStorage.getItem('inkIvyOrders')) || [];
    orders.push(order);
    localStorage.setItem('inkIvyOrders', JSON.stringify(orders));
    localStorage.removeItem('inkIvyCart');
    if (typeof updateBagCount === 'function') updateBagCount();

    $('#checkout-layout').slideUp(300);
    $('#confirmation').empty()
      .append($('<h2>').text('Thank you, ' + order.customer.name.split(' ')[0] + '!'))
      .append($('<p>').text('Order ' + order.id + ' is confirmed. Total: £' + total.toFixed(2) + '.'))
      .append($('<p>').text('A confirmation would be sent to ' + order.customer.email + '. This is a demonstration only.'))
      .append($('<a>', { href: 'index.html', class: 'button button-dark', text: 'Back to homepage' }))
      .prop('hidden', false).hide().fadeIn(400).focus();
  });
});