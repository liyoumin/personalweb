(() => {
  "use strict";

  function initialize() {
    document.querySelectorAll("[data-service-enquiry]").forEach((form) => {
      if (form.dataset.enquiryReady) return;
      form.dataset.enquiryReady = "true";
      const language = form.dataset.language;
      const text = (zh, en) => language === "zh" ? zh : language === "en" ? en : `${zh} | ${en}`;
      const subject = form.elements.namedItem("_subject");
      const service = form.elements.namedItem("service");
      const email = form.elements.namedItem("email");
      const message = form.elements.namedItem("message");
      const meetingPlatform = form.elements.namedItem("meeting_platform");
      const preferredTime = form.elements.namedItem("preferred_time");
      const status = form.querySelector("[data-enquiry-status]");
      const fallback = form.querySelector("[data-enquiry-fallback]");
      const button = form.querySelector('button[type="submit"]');

      function updateDraft() {
        const platform = meetingPlatform?.value || "";
        if (preferredTime) preferredTime.required = platform === "Tencent Meeting";
        subject.value = `${text("服务咨询", "Services enquiry")}: ${service.value}${platform && platform !== "Email only" ? ` · ${platform}` : ""}`;
        const meetingDetails = meetingPlatform
          ? `\nMeeting platform: ${platform}\nPreferred time (China UTC+8): ${preferredTime?.value || "To be agreed"}`
          : "";
        const body = `Email: ${email.value.trim()}\nService: ${service.value}${meetingDetails}\n\n${message.value.trim()}`;
        fallback.href = `mailto:liyoumin@ufl.edu?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;
      }

      function edited() {
        message.setCustomValidity("");
        if (!button.disabled) {
          status.textContent = "";
          fallback.hidden = true;
        }
        updateDraft();
      }

      form.addEventListener("input", edited);
      form.addEventListener("change", edited);
      updateDraft();
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (button.disabled) return;
        email.value = email.value.trim();
        message.value = message.value.trim();
        message.setCustomValidity(message.value.length < 10
          ? text("请简要说明你的问题与需求（至少10个字符）。", "Please describe your questions and needs in at least 10 characters.")
          : "");
        if (!form.reportValidity()) return;
        const data = Object.fromEntries(new FormData(form));
        if (data._honey) return;
        updateDraft();
        data._subject = subject.value;
        fallback.hidden = true;
        button.disabled = true;
        form.setAttribute("aria-busy", "true");
        status.textContent = text("正在提交咨询…", "Submitting your enquiry…");
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
          const response = await fetch("https://formsubmit.co/ajax/liyoumin@ufl.edu", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data),
            signal: controller.signal,
          });
          const result = await response.json();
          if (!response.ok || ![true, "true"].includes(result.success)
            || /activat|verif|confirm.*email/i.test(result.message || "")) {
            throw new Error("Submission was not confirmed");
          }
          status.textContent = data.meeting_platform === "Tencent Meeting"
            ? text("腾讯会议预约申请已提交。我将通过邮件确认时间并发送会议链接。", "Tencent Meeting request submitted. I will confirm the time and send the meeting link by email.")
            : text("咨询已提交，感谢你的联系。", "Enquiry submitted. Thank you.");
          if (service.value === data.service && email.value === data.email && message.value === data.message
            && (!meetingPlatform || meetingPlatform.value === data.meeting_platform)
            && (!preferredTime || preferredTime.value === data.preferred_time)) {
            form.reset();
          }
          updateDraft();
        } catch {
          status.textContent = text("暂时无法确认咨询是否提交成功，请使用下方邮件链接发送。", "Submission could not be confirmed. Please send your enquiry using the email link below.");
          fallback.hidden = false;
        } finally {
          clearTimeout(timeout);
          button.disabled = false;
          form.removeAttribute("aria-busy");
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
