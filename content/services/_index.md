---
title: services I can provide for you
summary: 专业定制，预算友好。英语与数学辅导、硕博申请、北京私享旅行及农业科技与专业咨询。 | Professional, personalized, budget-friendly tutoring, admissions, Beijing tours, and agricultural technology services.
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
      title: services I can provide for you
      subtitle: 专业服务 · 个性定制 | Professional services, tailored to you
      text: |-
        <div class="service-hero">
          <p lang="zh">李友民为个人与企业提供英语与数学辅导、硕博申请、北京私享旅行及农业科技与专业咨询。结合国际学习经历与专业资质，按你的目标、时间和预算定制服务。</p>
          <p lang="en">Youmin Li provides tutoring, graduate admissions guidance, private Beijing tours, and agricultural technology and professional consulting. International experience and certified expertise inform practical, personalized services for individuals and businesses, with pricing tailored to your scope and budget.</p>
          <details><summary>背景与资质 | Background & qualifications</summary>
            <p>美国、英国、比利时、德国、韩国首尔学习经历；旅行超过 30 个国家。<br>Studies in the USA, UK, Belgium, Germany and Seoul, South Korea; travel in over 30 countries.</p>
            <p>985 高校本科 · Erasmus Mundus 奖学金硕士 · 美国资助博士研究 · GRE 332 · TOEFL 104<br>985 bachelor's degree · Erasmus Mundus-funded master's · Funded US doctoral research.</p>
            <p>高中数学教师资格 · 初级会计资格 · 外经贸业务员专业证书 · 美国无人机执飞资质<br>High-school mathematics teaching, accounting, foreign trade and U.S. drone pilot qualifications.</p>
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
                <option>Beijing private tours</option>
                <option>农业科技与专业咨询 | AgTech & professional consulting</option>
                <option>其他咨询 | Other enquiry</option>
              </select>
            </label>
            <label for="enquiry-email">你的邮箱 | Your email
              <input id="enquiry-email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="you@example.com">
            </label>
            <label class="service-booking-wide" for="enquiry-message">问题与需求 | Questions & needs
              <textarea id="enquiry-message" name="message" rows="4" minlength="10" maxlength="5000" required placeholder="请说明目标、时间与预算。 | Tell me your goals, timeline and budget."></textarea>
            </label>
          </div>
          <input type="hidden" name="_subject" value="Website service enquiry">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="https://liyoumin.github.io/personalweb/services/#consultation">
          <input type="text" name="_honey" class="service-enquiry-honey" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button class="service-booking-button" type="submit">发送咨询 | Send enquiry</button>
          <p class="service-booking-note">咨询将发送至 liyoumin@ufl.edu。 | Your enquiry is emailed to liyoumin@ufl.edu.</p>
          <p data-enquiry-status role="status" aria-live="polite"></p>
          <a data-enquiry-fallback href="mailto:liyoumin@ufl.edu" hidden>通过邮件发送 | Send using your email app</a>
        </form>
    design:
      columns: '1'
  - block: markdown
    id: consultation
    content:
      title: 预约咨询 | Book a consultation
      text: |-
        <div class="service-booking service-overview-booking">
          <p><strong>60 min · RMB 200 / USD 30</strong><br>每周 7 天、24 小时均可在线预约；请在日历中选择可用时段。<br>Book online 24/7; choose an available time in the calendar (Beijing: UTC+8).</p>
          <a class="service-booking-button" href="https://scheduler.zoom.us/youmin-li/youmin-services" target="_blank" rel="noopener noreferrer">选择时间 | Choose a time →</a>
          <p class="service-booking-note">Zoom 自动邮件发送专属会议链接，预约后跳转至 <a href="https://wise.com/pay/me/youminl4">Wise 付款</a>。<br>Zoom emails your unique meeting link and redirects you to Wise for payment.</p>
        </div>
    design:
      columns: '1'
  - block: collection
    content:
      title: 四项专业服务 | Explore the four services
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
              <p><strong>中国 · 北京 | Beijing, China</strong><br>北京市海淀区金码大厦<br><span lang="en">Jinma Building, Haidian District, Beijing</span></p>
              <p><strong>美国 · 盖恩斯维尔 | Gainesville, USA</strong><br>2800 SW Williston Rd, Gainesville, FL 32608, USA</p>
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
