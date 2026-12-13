// Sends the quote form to Formspree without leaving the page.
(function () {
    var form = document.getElementById('quote_form');
    if (!form) return;
    var status = document.getElementById('quote_status');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var button = form.querySelector('button[type="submit"]');
        button.disabled = true;
        status.textContent = 'Sending...';
        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        }).then(function (res) {
            if (res.ok) {
                form.reset();
                status.textContent = "Thanks! I'll get back to you within 2 business days.";
            } else {
                status.textContent = 'Something went wrong. Please email JWhite@JWhiteAnalytics.com instead.';
            }
        }).catch(function () {
            status.textContent = 'Something went wrong. Please email JWhite@JWhiteAnalytics.com instead.';
        }).finally(function () {
            button.disabled = false;
        });
    });
})();
