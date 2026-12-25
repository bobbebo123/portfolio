/* قواسم مشتركة لكل صفحات الديمو: قائمة الموبايل، سنة الفوتر، وفورم بيبعت على واتساب بعد التحقق. */
(function () {
    'use strict';

    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.querySelector('[data-nav]');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = String(new Date().getFullYear());
    });

    var phoneRe = /^(?:\+?20|0)?1[0125][0-9]{8}$/;

    document.querySelectorAll('form[data-wa]').forEach(function (form) {
        var number = form.getAttribute('data-wa');
        var intro = form.getAttribute('data-intro') || 'طلب جديد';
        var status = form.querySelector('[data-status]');
        var done = form.querySelector('[data-done]');
        var summary = form.querySelector('[data-summary]');
        var link = form.querySelector('[data-link]');

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var bad = null;

            form.querySelectorAll('input, select, textarea').forEach(function (field) {
                field.removeAttribute('aria-invalid');
                if (!field.required) return;
                var value = (field.value || '').trim();
                var ok = value.length > 1;
                if (ok && field.type === 'tel') ok = phoneRe.test(value.replace(/[\s-]/g, ''));
                if (ok && field.type === 'email') ok = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(value);
                if (!ok) {
                    field.setAttribute('aria-invalid', 'true');
                    if (!bad) bad = field;
                }
            });

            if (bad) {
                if (status) status.textContent = 'راجع الحقول المعلَّمة بالأحمر.';
                bad.focus();
                return;
            }

            var lines = [];
            form.querySelectorAll('[data-label]').forEach(function (field) {
                var value = (field.value || '').trim();
                if (value) lines.push(field.getAttribute('data-label') + ': ' + value);
            });

            var text = intro + '\n' + lines.join('\n');
            var url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(text);

            if (summary) summary.textContent = lines.join(' · ');
            if (link) link.href = url;
            if (status) status.textContent = '';
            if (done) {
                form.querySelectorAll('[data-step="1"]').forEach(function (el) { el.hidden = true; });
                done.hidden = false;
                done.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }
            window.open(url, '_blank', 'noopener');
        });
    });
})();
