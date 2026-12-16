document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-service-enquiry]');
  if (!form) return;
  const subject = form.elements.namedItem('_subject');
  const service = form.elements.namedItem('service');
  const status = form.querySelector('[data-enquiry-status]');
  const fallback = form.querySelector('[data-enquiry-fallback]');
  const button = form.querySelector('button[type="submit"]');
  service.addEventListener('change', () => {
    subject.value = `Services enquiry: ${service.value}`;
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return;
    subject.value = `Services enquiry: ${data.service}`;
    data._subject = subject.value;
    const body = `Email: ${data.email}\nService: ${data.service}\n\n${data.message}`;
    fallback.href = `mailto:liyoumin@ufl.edu?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;
    fallback.hidden = true;
    button.disabled = true;
    status.textContent = '发送中… | Sending…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/liyoumin@ufl.edu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || ![true, 'true'].includes(result.success) || /activat|verif|confirm.*email/i.test(result.message || '')) {
        throw new Error('Delivery not confirmed');
      }
      status.textContent = '咨询已提交。你也可以在下方预约通话。 | Enquiry submitted. You can also book a call below.';
      form.reset();
    } catch {
      status.textContent = '暂时无法确认发送，请使用下方邮件链接发送咨询。 | Delivery could not be confirmed. Please use the email link below.';
      fallback.hidden = false;
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
    }
  });
});
