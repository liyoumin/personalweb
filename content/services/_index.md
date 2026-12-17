---
title: Services I can provide for you
summary: 专业定制，预算友好。英语、高考数学、奥数辅导、硕博申请、旅行远足向导及农业科技与专业咨询。 | Professional, personalized, budget-friendly academic consultation and supports in agriculture and economics, tours and guidence, and AI-based smart agricultural technology and financial services.
type: landing

cascade:
  - _target:
      kind: page
    params:
      show_breadcrumb: true

sections:
  - block: markdown
    id: services-introduction
    content:
      title: Services I can provide for you
      subtitle: 专业服务 · 个性定制 | Professional services, tailored to you
      text: |-
        <div class="service-hero">
          <p lang="zh">为您提供专业的英语与数学辅导、硕博申请、学术支持、财税服务及农业科技服务与专业咨询。结合国际学习经历与专业资质，按你的目标、时间和预算定制服务。</p>
          <p lang="en">We can provide professional academic supports, tours and hiking guidence, AI-based smart agricultural technology, financial services and professional consulting. Checking detailed services in below 4 sections. International experience and certified expertise inform practical, personalized services for individuals and businesses, with pricing tailored to your scope and budget.</p>
          <details><summary>背景与资质 | Background & qualifications</summary>
            <p>中国、美国、英国、德国、比利时、韩国首尔学习经历；旅行超过 30 个国家。<br>Studies in the USA, UK, Belgium, Germany and Seoul, South Korea; traveled over 30 countries.</p>
            <p>985 高校本科 · Erasmus Mundus 奖学金硕士 · 美国资助博士研究 · GRE 332 · TOEFL 104<br>985 bachelor's degree · Erasmus Mundus-funded master's · Funded US doctoral research.</p>
            <p>高中数学教师资格 · 初级会计资格 · 外经贸业务员专业证书 · 美国FAA无人机执飞资质<br>High-school mathematics teaching, accountor, foreign trade and FAA remote pilot qualifications.</p>
            <p><a href="https://liyoumin.github.io/personalweb/experience/#awards">获奖记录 · Awards</a> · <a href="https://liyoumin.github.io/personalweb/project/scikit/">智能灌溉项目 · Smart irrigation</a></p>
          </details>
        </div>
    design:
      columns: '1'
  - block: markdown
    id: enquiry
    content:
      title: 服务咨询 | Send an enquiry
      text: |-
        <form class="service-enquiry service-booking" data-service-enquiry action="https://formsubmit.co/liyoumin@ufl.edu" method="POST">
          <div class="service-booking-fields">
            <label for="enquiry-service">咨询项目 | Service
              <select id="enquiry-service" name="service" required>
                <option value="">请选择 | Please select</option>
                <option>英语与数学辅导 | English & mathematics tutoring</option>
                <option>硕博申请 | Graduate admissions</option>
                <option>Beijing tours hiking guider </option>
                <option>智慧农业科技与学术服务咨询 |AI-based AgTech & professional academic consulting</option>
                <option>其他咨询 | Other enquiry</option>
              </select>
            </label>
            <label for="enquiry-email">你的邮箱 | Your email
              <input id="enquiry-email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="you@example.com">
            </label>
            <label for="enquiry-platform">会议方式 | Meeting platform
              <select id="enquiry-platform" name="meeting_platform">
                <option value="Email only">仅邮件咨询 | Email enquiry only</option>
                <option value="Zoom">Zoom</option>
                <option value="Tencent Meeting">腾讯会议 | Tencent Meeting</option>
              </select>
            </label>
            <label for="enquiry-time">意向时间 | Preferred time (UTC+8)
              <input id="enquiry-time" name="preferred_time" type="datetime-local">
            </label>
            <input type="hidden" name="meeting_timezone" value="Asia/Shanghai (UTC+8)">
            <label class="service-booking-wide" for="enquiry-message">问题与需求 | Questions & needs
              <textarea id="enquiry-message" name="message" rows="4" minlength="10" maxlength="5000" required placeholder="请说明目标、时间与预算。 | Tell me your goals, timeline and budget."></textarea>
            </label>
          </div>
          <input type="hidden" name="_subject" value="Website service enquiry">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="https://liyoumin.github.io/personalweb/services/#enquiry">
          <input type="text" name="_honey" class="service-enquiry-honey" tabindex="-1" autocomplete="off" aria-hidden="true">
          <p class="service-booking-note">选择线上会议并填写意向时间，我将通过邮件确认时间并发送会议链接。<br>Consultations: 1 hour, RMB 200 or USD 30. Select online meeting and your preferred time; I will confirm the appointment and send its meeting link by email. For Zoom, <a href="https://scheduler.zoom.us/youmin-li/youmin-services" target="_blank" rel="noopener noreferrer">book directly in the calendar</a>.</p>
          <button class="service-booking-button" type="submit">发送咨询 | Send enquiry</button>
          <p data-enquiry-status role="status" aria-live="polite"></p>
          <a data-enquiry-fallback href="mailto:liyoumin@ufl.edu" hidden>通过邮件发送 | Send using your email app</a>
        </form>
    design:
      columns: '1'
  - block: collection
    content:
      title: 四大板块专业服务 | Explore the four services
      count: 4
      filters:
        folders:
          - services
      sort_by: Weight
      sort_ascending: true
    design:
      view: service-card
      columns: 2
  - block: markdown
    id: contact
    content:
      title: 联系我 | Let's talk
      text: |-
        <div class="service-contact">
          <div class="service-contact-details">
            <address>
              <p><strong>中国 · 北京 | Beijing, China</strong><br>北京市海淀区学院路金码大厦<br><span lang="en">Jinma Building, Haidian District, Beijing</span></p>
              <p><strong>美国 · 佛罗里达 | Gainesville, USA</strong><br>2800 SW Williston Rd, Gainesville, FL 32608, USA</p>
              <p><strong>电话 | Phone</strong><br><a href="tel:+8615693336844">+86 15693336844</a><br><a href="tel:+13527099750">+1 3527099750</a></p>
              <p><strong>邮件 | Email</strong><br><a href="mailto:liyoumin@ufl.edu">liyoumin@ufl.edu</a></p>
            </address>
          </div>
          <figure class="service-wechat">
            <div class="wechat-qr"><img src="/personalweb/uploads/wechat-youmin.png" alt="Youmin Li 的微信二维码 | Youmin Li's WeChat QR code" width="960" height="2079" loading="lazy" decoding="async"></div>
            <figcaption><strong>微信 | WeChat</strong><br>扫码添加好友 · Scan to connect</figcaption>
            <a href="/personalweb/uploads/wechat-youmin.png" target="_blank" rel="noopener">打开完整二维码图片 | Open original QR image</a>
          </figure>
        </div>
    design:
      columns: '1'
---
