(() => {
  "use strict";

  document.querySelectorAll("[data-service-booking]").forEach((container) => {
    const zh = container.dataset.language === "zh";
    const form = container.querySelector("form");
    const date = form.elements.namedItem("date");
    const time = form.elements.namedItem("time");
    const duration = form.elements.namedItem("duration");
    const summary = container.querySelector("[data-booking-summary]");
    const draft = container.querySelector("[data-booking-draft]");
    const draftText = container.querySelector("[data-booking-text]");
    const emailLink = container.querySelector("[data-booking-email]");
    const eastern = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", year: "numeric", month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "short"
    });

    function beijingToday() {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(new Date());
      const get = (type) => parts.find((part) => part.type === type).value;
      return `${get("year")}-${get("month")}-${get("day")}`;
    }

    function startTime() {
      return new Date(`${date.value}T${time.value}:00+08:00`);
    }

    function update() {
      date.min = beijingToday();
      date.setCustomValidity("");
      time.setCustomValidity("");
      for (const option of time.options) {
        option.disabled = !!date.value && new Date(`${date.value}T${option.value}:00+08:00`).getTime() <= Date.now();
      }
      const start = startTime();
      const valid = date.value >= date.min && Number.isFinite(start.getTime()) && start.getTime() > Date.now();
      const hours = Number(duration.value);
      if (valid) {
        const end = new Date(start.getTime() + hours * 3600000);
        const range = `${eastern.format(start)} – ${eastern.format(end)}`;
        summary.textContent = zh
          ? `美国东部时间：${range}。${hours} 小时预计 ¥${hours * 200}–${hours * 500}；具体报价与时段待邮件确认。`
          : `US Eastern: ${range}. Estimated ${hours}-hour fee: RMB ${hours * 200}–${hours * 500}; final price and time confirmed by email.`;
      } else {
        summary.textContent = zh ? "请选择未来的日期与时段。费用为 ¥200–500 / 小时。" : "Choose a future date and time. Tutoring costs RMB 200–500 per hour.";
      }
      draft.hidden = true;
      emailLink.removeAttribute("href");
      return valid;
    }

    date.value = beijingToday();
    // Start with the next future whole hour in Beijing, or tomorrow at 09:00.
    const nextHour = Math.ceil((Date.now() + 1) / 3600000) * 3600000;
    const nextBeijing = new Date(nextHour + 8 * 3600000).toISOString();
    if (nextBeijing.slice(0, 10) === date.value) {
      time.value = `${nextBeijing.slice(11, 13)}:00`;
    } else {
      date.value = nextBeijing.slice(0, 10);
      time.value = "09:00";
    }

    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!update()) {
        time.setCustomValidity(zh ? "请选择未来的预约时间。" : "Please select a future appointment time.");
        form.reportValidity();
        return;
      }
      if (!form.reportValidity()) return;
      const hours = Number(duration.value);
      const start = startTime();
      const end = new Date(start.getTime() + hours * 3600000);
      const subject = form.elements.namedItem("subject").value;
      const format = form.elements.namedItem("format").value;
      const notes = form.elements.namedItem("notes").value.trim();
      const body = [
        zh ? "您好，我想预约以下辅导课程：" : "Hello Youmin, I would like to request a tutoring session:",
        "",
        `${zh ? "科目" : "Subject"}: ${subject}`,
        `${zh ? "开始时间（北京时间 UTC+8）" : "Start (Beijing UTC+8)"}: ${date.value} ${time.value}`,
        `US Eastern: ${eastern.format(start)} – ${eastern.format(end)}`,
        `${zh ? "时长（小时）" : "Duration (hours)"}: ${hours}`,
        `${zh ? "形式" : "Format"}: ${format}`,
        `${zh ? "预计费用" : "Estimated fee"}: RMB ${hours * 200}–${hours * 500}`,
        `${zh ? "学习目标与说明" : "Goals and notes"}: ${notes || (zh ? "无" : "None")}`,
        "",
        zh ? "请确认可用时段、具体报价及授课安排。" : "Please confirm availability, the final price, and the session arrangements."
      ].join("\n");
      const title = `${zh ? "辅导预约" : "Tutoring request"}: ${subject} / ${date.value} ${time.value} Beijing`;
      draftText.value = body;
      emailLink.href = `mailto:liyoumin@ufl.edu?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
      container.querySelector("[data-booking-status]").textContent = zh
        ? "邮件草稿已准备好。请打开邮件应用，检查后发送；收到回复确认后预约生效。"
        : "Your draft is ready. Open your email app, review and send it; your appointment is confirmed when you receive a reply.";
      draft.hidden = false;
    });

    update();
    form.hidden = false;
  });
})();
