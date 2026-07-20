export const siteConfig = {
  companyName: "Electrician On Call",
  phoneDisplay: "(214) 235-7251",
  phoneHref: "tel:+12142357251",
  smsDisplay: "(469) 754-8374",
  smsHref: "sms:+14697548374",
  email: "ally@eocdfw.com",
  address: "6703 Levelland Rd, Suite B, Dallas, TX 75252",
  bookingUrl: "https://book.housecallpro.com/book/Electrician-On-Call-The-Electrical-and-AC-Repair-Company/e6ef48e2afb644febf32266240800604",
  publishedLicenses: ["TECL81545", "TACLB82932E"]
};

const contactStrip = `
  <section class="section contact-strip" aria-labelledby="contact-strip-title">
    <div>
      <p class="kicker">Ready when you are</p>
      <h2 id="contact-strip-title">Choose the next step that fits the job.</h2>
      <p>Book planned service online or use phone and text for a faster conversation.</p>
    </div>
    <div class="contact-strip__actions">
      <a class="button button--light" href="${siteConfig.bookingUrl}" target="_blank" rel="noopener">Schedule service <span aria-hidden="true">↗</span></a>
      <a class="button button--line-light" href="${siteConfig.phoneHref}">Call ${siteConfig.phoneDisplay}</a>
    </div>
  </section>`;

export const pages = [
  {
    file: "index.html",
    nav: "home",
    title: "Electrical & HVAC Service in DFW | Electrician On Call",
    description: "Concept redesign for Electrician On Call: electrical and HVAC service pathways for homeowners, businesses and real-estate professionals in DFW.",
    eyebrow: "Electrical + HVAC · Dallas–Fort Worth",
    headline: "Electrical &amp; HVAC service in DFW—clear diagnosis, no sales pressure.",
    lead: "Repairs, inspections and planned improvements for homes, businesses and real-estate transactions—with a direct path to the right next step.",
    home: true,
    body: `
      <section class="section route-section" id="services" aria-labelledby="route-title">
        <div class="section-heading section-heading--split">
          <div><p class="kicker">Start with the problem</p><h2 id="route-title">What needs attention?</h2></div>
          <p>Skip the catalogue. Choose the closest situation and see what the service visit is designed to cover.</p>
        </div>
        <div class="route-grid">
          <a class="route-card route-card--primary" href="electrical.html"><span class="route-card__index">01 / Electrical</span><h3>Power, panels &amp; repairs</h3><p>Breakers, outlets, lighting, panels, surge protection, EV charging and planned upgrades.</p><span class="text-link">Explore electrical <span aria-hidden="true">→</span></span></a>
          <a class="route-card route-card--dark" href="heating-cooling.html"><span class="route-card__index">02 / HVAC</span><h3>Heating, cooling &amp; air</h3><p>System issues, replacements, tune-ups, ductwork and indoor air quality.</p><span class="text-link">Explore HVAC <span aria-hidden="true">→</span></span></a>
          <a class="route-card" href="real-estate.html"><span class="route-card__index">03 / Property</span><h3>Option-period support</h3><p>Diagnostics, repair lists and documented next steps for real-estate timelines.</p><span class="text-link">For real-estate pros <span aria-hidden="true">→</span></span></a>
          <a class="route-card" href="commercial.html"><span class="route-card__index">04 / Projects</span><h3>Commercial &amp; managed work</h3><p>Service calls, improvements, construction coordination and property maintenance.</p><span class="text-link">For business <span aria-hidden="true">→</span></span></a>
        </div>
      </section>

      <section class="section promise-section" id="why-us" aria-labelledby="promise-title">
        <div class="promise-mark" aria-hidden="true"><span>NO</span><span>PRESSURE</span></div>
        <div class="promise-copy">
          <p class="kicker">The useful difference</p>
          <h2 id="promise-title">Understand the issue before deciding what comes next.</h2>
          <p class="lede">The current company messaging emphasizes technicians who diagnose rather than sell on commission. The redesigned experience makes that idea the center of the journey—not a paragraph buried below the services.</p>
          <ul class="check-list">
            <li><span>01</span> Describe the symptoms and urgency.</li>
            <li><span>02</span> Review the findings and available options.</li>
            <li><span>03</span> Approve work only after the scope is clear.</li>
          </ul>
          <p class="validation-note">Published company positioning. Confirm operational wording before launch.</p>
        </div>
      </section>

      <section class="section process-section" aria-labelledby="process-title">
        <div class="section-heading"><p class="kicker">How service works</p><h2 id="process-title">A shorter path from problem to plan.</h2></div>
        <ol class="process-list">
          <li><span class="process-list__number">01</span><div><h3>Choose the route</h3><p>Book planned service, call for an urgent issue, or start a project conversation.</p></div></li>
          <li><span class="process-list__number">02</span><div><h3>Share the essentials</h3><p>Service type, ZIP code, timing and a short description—nothing promotional is preselected.</p></div></li>
          <li><span class="process-list__number">03</span><div><h3>Review the next step</h3><p>The team confirms availability and scope. No automated diagnosis is offered by this prototype.</p></div></li>
        </ol>
      </section>

      <section class="section audience-section" aria-labelledby="audience-title">
        <div class="audience-intro"><p class="kicker">One team, distinct workflows</p><h2 id="audience-title">Built around the deadline you are actually facing.</h2></div>
        <div class="audience-list">
          <article><span>Homeowners</span><h3>Something stopped working.</h3><p>Get to electrical or HVAC service without navigating every capability.</p></article>
          <article><span>Real estate</span><h3>The option period is moving.</h3><p>Share the property, deadline and inspection context through a dedicated route.</p></article>
          <article><span>Business &amp; construction</span><h3>The job needs coordination.</h3><p>Start with property type, scope and timing rather than a residential form.</p></article>
        </div>
      </section>

      <section class="section area-section" aria-labelledby="area-title">
        <div><p class="kicker">Published service area</p><h2 id="area-title">Dallas–Fort Worth, organized by where service is actually offered.</h2></div>
        <div class="area-board">
          <p class="area-board__label">Core counties published on the current site</p>
          <div class="area-board__counties"><span>Dallas</span><span>Collin</span><span>Denton</span><span>Rockwall</span><span>Tarrant</span></div>
          <p>Greater Austin and Greater Houston are described as property-maintenance-only areas and must be confirmed before launch.</p>
          <a class="text-link" href="contact.html">Check a city or ZIP code <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section class="section faq-section" aria-labelledby="faq-title">
        <div class="section-heading"><p class="kicker">Straight answers</p><h2 id="faq-title">Before you schedule</h2></div>
        <div class="faq-list">
          <details><summary>Do you provide both electrical and HVAC service?</summary><p>The current site publishes residential and commercial electrical, heating, cooling, ductwork and indoor-air-quality services. Confirm the exact current scope when scheduling.</p></details>
          <details><summary>How can I request service?</summary><p>Use the published Housecall Pro booking link for planned service, call ${siteConfig.phoneDisplay}, or text ${siteConfig.smsDisplay}.</p></details>
          <details><summary>Is emergency service available around the clock?</summary><p>The current site advertises emergency service and text availability 24/7, but hours and response expectations require owner confirmation before this claim can be published as final copy.</p></details>
          <details><summary>Is financing available?</summary><p>The current site publishes financing options subject to approval. Partners, rates and eligibility must be confirmed before reuse.</p></details>
        </div>
      </section>
      ${contactStrip}`
  },
  {
    file: "electrical.html",
    nav: "services",
    title: "Electrical Services in DFW | Electrician On Call Concept",
    description: "Explore the electrical repair, panel, lighting, inspection and improvement services published by Electrician On Call for DFW.",
    eyebrow: "Electrical services",
    headline: "From the first warning sign to a documented electrical plan.",
    lead: "A focused route for troubleshooting, panels, lighting, inspections and planned upgrades—without mixing the job with HVAC or promotional offers.",
    body: `
      <section class="section signal-section" aria-labelledby="signals-title"><div class="section-heading"><p class="kicker">When to call</p><h2 id="signals-title">Start with what you can observe.</h2></div><div class="signal-grid"><article><span>01</span><h3>Power &amp; breakers</h3><p>Repeated trips, partial power, dead outlets or unexplained interruptions.</p></article><article><span>02</span><h3>Heat, odor or sound</h3><p>Warm devices, burning odor, buzzing or visible damage require prompt professional review.</p></article><article><span>03</span><h3>Capacity &amp; upgrades</h3><p>New equipment, remodels, EV charging and panel changes need a planned electrical scope.</p></article></div></section>
      <section class="section scope-section" aria-labelledby="scope-title"><div><p class="kicker">Published capabilities</p><h2 id="scope-title">Electrical work, grouped by decision.</h2></div><div class="scope-list"><article><h3>Repair &amp; troubleshooting</h3><p>Breakers, outlets, switches, circuits, wiring faults and electrical diagnostics.</p></article><article><h3>Panels &amp; protection</h3><p>Panel replacements, main breakers, meter risers, grounding and surge protection.</p></article><article><h3>Lighting &amp; improvements</h3><p>Fixtures, dimmers, dedicated circuits, exterior lighting and renovation support.</p></article><article><h3>Inspections &amp; permits</h3><p>Electrical inspections, prioritized repair lists and municipal permit support where applicable.</p></article></div></section>
      <section class="section safety-panel"><div><p class="kicker">Safety note</p><h2>Do not use a website to diagnose an electrical hazard.</h2></div><p>If there is smoke, fire, sparking or immediate danger, leave the area and contact the appropriate emergency service. This concept does not provide remote safety instructions.</p></section>
      ${contactStrip}`
  },
  {
    file: "heating-cooling.html",
    nav: "services",
    title: "Heating & Cooling Service in DFW | Electrician On Call Concept",
    description: "A clearer route to AC, furnace, ductwork, maintenance and indoor-air-quality services published by Electrician On Call.",
    eyebrow: "Heating · Cooling · Air",
    headline: "Comfort problems, separated from the sales pitch.",
    lead: "Describe the symptoms, property and timing first. Then review repair, maintenance or replacement options with the service team.",
    body: `
      <section class="section signal-section" aria-labelledby="hvac-signals"><div class="section-heading"><p class="kicker">What you may notice</p><h2 id="hvac-signals">Symptoms are useful. Online diagnosis is not.</h2></div><div class="signal-grid"><article><span>01</span><h3>No heating or cooling</h3><p>The system does not start, cycles unexpectedly or cannot hold the set temperature.</p></article><article><span>02</span><h3>Uneven airflow</h3><p>Rooms feel inconsistent, vents deliver weak airflow or duct leakage is suspected.</p></article><article><span>03</span><h3>Noise, odor or moisture</h3><p>New sounds, odors or visible moisture deserve a professional assessment.</p></article></div></section>
      <section class="section scope-section" aria-labelledby="hvac-scope"><div><p class="kicker">Published capabilities</p><h2 id="hvac-scope">One HVAC route, four clear decisions.</h2></div><div class="scope-list"><article><h3>Repair</h3><p>Air conditioners, furnaces, thermostats and published residential/commercial equipment.</p></article><article><h3>Maintenance</h3><p>Seasonal tune-ups and preventive service. Exact plans and guarantees require confirmation.</p></article><article><h3>Replacement</h3><p>Condensing units, rooftop units, furnaces and mini-split systems, subject to current availability.</p></article><article><h3>Ductwork &amp; air quality</h3><p>Duct sealing, replacement and indoor-air-quality assessment without unsupported medical claims.</p></article></div></section>
      <section class="section safety-panel"><div><p class="kicker">Content standard</p><h2>Clear comfort information without health promises.</h2></div><p>The final site should describe products and measured conditions, not suggest that HVAC or purification equipment treats illness.</p></section>
      ${contactStrip}`
  },
  {
    file: "commercial.html",
    nav: "commercial",
    title: "Commercial Electrical & HVAC | Electrician On Call Concept",
    description: "Commercial electrical, HVAC, property-maintenance and project coordination pathways for DFW businesses and contractors.",
    eyebrow: "Commercial + project work",
    headline: "Give the project team the scope before the sales conversation.",
    lead: "A dedicated intake route for service calls, improvements, construction and managed properties—built around property type, deadline and documentation.",
    body: `
      <section class="section project-board" aria-labelledby="project-title"><div><p class="kicker">Project intake</p><h2 id="project-title">The five details that move a commercial request forward.</h2></div><ol><li><span>01</span>Property type and occupied status</li><li><span>02</span>Electrical, HVAC or combined scope</li><li><span>03</span>Service call, improvement or construction</li><li><span>04</span>Required date and access constraints</li><li><span>05</span>Plans, photos or documentation available</li></ol></section>
      <section class="section scope-section" aria-labelledby="commercial-scope"><div><p class="kicker">Published segments</p><h2 id="commercial-scope">Workflows for operating properties and active projects.</h2></div><div class="scope-list"><article><h3>Service &amp; maintenance</h3><p>Commercial electrical and HVAC service for operating properties.</p></article><article><h3>Renovations</h3><p>Improvements to existing spaces with coordinated electrical and HVAC scope.</p></article><article><h3>New construction</h3><p>Published support for retail, offices, restaurants, custom homes and mixed-use projects.</p></article><article><h3>Property management</h3><p>Repair coordination and maintenance across published service areas, subject to confirmation.</p></article></div></section>
      ${contactStrip}`
  },
  {
    file: "real-estate.html",
    nav: "real-estate",
    title: "Electrical & HVAC Support for Real Estate | EOC Concept",
    description: "A focused Electrician On Call concept for option periods, repair lists, pre-listing reviews and property-management deadlines.",
    eyebrow: "Real-estate professionals",
    headline: "Property deadlines need a service route of their own.",
    lead: "Share the address, deadline, inspection context and required documentation in one focused workflow for realtors, investors and property managers.",
    body: `
      <section class="section deadline-section" aria-labelledby="deadline-title"><div class="deadline-display"><span>OPTION</span><strong>PERIOD</strong><small>Timing must be confirmed by the service team.</small></div><div><p class="kicker">Purpose-built intake</p><h2 id="deadline-title">Less back-and-forth when the clock matters.</h2><p>The current site publishes pre-listing assessments, option-period diagnostics, repair reports, punch lists and move-in/move-out checks. The new flow asks for the deadline first and avoids making unconfirmed turnaround promises.</p><a class="button button--primary" href="contact.html#project-form">Share property details</a></div></section>
      <section class="section process-section" aria-labelledby="property-process"><div class="section-heading"><p class="kicker">Suggested workflow</p><h2 id="property-process">Property, deadline, document.</h2></div><ol class="process-list"><li><span class="process-list__number">01</span><div><h3>Identify the transaction</h3><p>Pre-listing, option period, repair list, investment evaluation or managed-property request.</p></div></li><li><span class="process-list__number">02</span><div><h3>Set the deadline</h3><p>Provide the closing or option-period date without assuming availability.</p></div></li><li><span class="process-list__number">03</span><div><h3>Confirm deliverables</h3><p>Clarify whether the request needs diagnosis, repairs, photos, a written report or a quote.</p></div></li></ol></section>
      ${contactStrip}`
  },
  {
    file: "about.html",
    nav: "about",
    title: "About Electrician On Call | Concept Prototype",
    description: "A concise, source-conscious company story for the Electrician On Call concept redesign.",
    eyebrow: "About the company",
    headline: "A local service story, told without the wall of claims.",
    lead: "The current site identifies David Jones and Irum Jones as founders and describes the business as family-owned, veteran-owned and women-led. Ownership and credential language requires confirmation before launch.",
    body: `
      <section class="section story-section" aria-labelledby="story-title"><div class="story-index" aria-hidden="true">DFW<br>2000*</div><div><p class="kicker">Published history</p><h2 id="story-title">Built in Dallas around electrical and HVAC service.</h2><p class="lede">One current page states that the company opened in 2000, while other pages describe 19+, 20+ and 26+ years in business. The concept keeps the story concise and blocks the founding-year claim until the owner establishes a source of truth.</p><p>The strongest published positioning is not a statistic: technicians are described as diagnosticians rather than commission-driven salespeople. That idea informs the service journey throughout this prototype.</p><p class="validation-note">*Founding year, ownership labels, biographies and credentials require confirmation before publication.</p></div></section>
      <section class="section values-section" aria-labelledby="values-title"><div class="section-heading"><p class="kicker">Editorial principles</p><h2 id="values-title">What the rebuilt brand should prove.</h2></div><div class="values-grid"><article><span>01</span><h3>Clarity</h3><p>Explain findings, scope and next steps in plain language.</p></article><article><span>02</span><h3>Technical care</h3><p>Show verified licenses, training and process rather than generic superlatives.</p></article><article><span>03</span><h3>Local accountability</h3><p>Publish accurate areas, contact routes and response expectations.</p></article></div></section>
      ${contactStrip}`
  },
  {
    file: "contact.html",
    nav: "contact",
    title: "Contact & Schedule | Electrician On Call Concept",
    description: "Choose online booking, phone, text or a non-sending prototype form for Electrician On Call service in DFW.",
    eyebrow: "Contact + booking",
    headline: "Choose a route. Know what happens next.",
    lead: "Booking, call and text remain separate. The form below is a local demonstration and cannot send information.",
    body: `
      <section class="section contact-grid" aria-labelledby="contact-title"><div class="contact-options"><p class="kicker">Published contact routes</p><h2 id="contact-title">For service requests</h2><a class="contact-option" href="${siteConfig.bookingUrl}" target="_blank" rel="noopener"><span>Schedule online</span><strong>Housecall Pro ↗</strong></a><a class="contact-option" href="${siteConfig.phoneHref}"><span>Call</span><strong>${siteConfig.phoneDisplay}</strong></a><a class="contact-option" href="${siteConfig.smsHref}"><span>Text</span><strong>${siteConfig.smsDisplay}</strong></a><a class="contact-option" href="mailto:${siteConfig.email}"><span>Email</span><strong>${siteConfig.email}</strong></a><p class="validation-note">Office hours, emergency coverage and response times require confirmation.</p></div>
      <form class="prototype-form" id="project-form" data-prototype-form novalidate><div class="form-intro"><p class="kicker">Safe local demo</p><h2>Describe the request</h2><p>No information leaves this browser.</p></div><div class="field-row"><label><span>Name</span><input name="name" autocomplete="name" required></label><label><span>Phone or email</span><input name="contact" autocomplete="tel" required></label></div><label><span>Service category</span><select name="service" required><option value="">Choose one</option><option>Electrical</option><option>Heating & cooling</option><option>Real estate</option><option>Commercial / project</option><option>Not sure</option></select></label><div class="field-row"><label><span>ZIP code or city</span><input name="location" autocomplete="postal-code" required></label><label><span>Timing</span><select name="timing" required><option value="">Choose one</option><option>Urgent</option><option>This week</option><option>Planning ahead</option></select></label></div><label><span>Short description</span><textarea name="details" rows="5" required></textarea></label><label class="checkbox"><input type="checkbox" name="marketing"><span>Marketing updates (optional)</span></label><button class="button button--primary" type="submit">Review demo request</button><p class="form-status" role="status" aria-live="polite"></p></form></section>
      <section class="section office-section"><div><p class="kicker">Published office</p><h2>${siteConfig.address}</h2></div><p>Address and license status must be independently confirmed before this prototype becomes an official site.</p></section>`
  },
  {
    file: "privacy.html",
    nav: "none",
    title: "Privacy Draft | Electrician On Call Concept",
    description: "Draft privacy requirements for the Electrician On Call concept prototype; legal review required before use.",
    eyebrow: "Draft policy · legal review required",
    headline: "Privacy should be part of the service flow—not an afterthought.",
    lead: "This prototype collects and transmits no form data. The following requirements are operational notes, not legal advice.",
    body: `<section class="section policy-content"><h2>Before a production form is connected</h2><ul><li>Identify the legal entity and contact responsible for collected data.</li><li>State purpose, retention, vendors and deletion procedures.</li><li>Separate service consent from optional marketing.</li><li>Never send message contents or personal data to analytics.</li><li>Review applicable United States and Texas obligations with qualified counsel.</li></ul><p class="validation-note">[LEGAL REVIEW REQUIRED BEFORE COMMERCIAL USE]</p></section>`
  },
  {
    file: "terms.html",
    nav: "none",
    title: "Terms Draft | Electrician On Call Concept",
    description: "Draft terms requirements for the Electrician On Call concept prototype; legal review required before use.",
    eyebrow: "Draft terms · legal review required",
    headline: "Offers, warranties and booking terms need one source of truth.",
    lead: "This page is a requirements placeholder and does not create commercial terms or a service agreement.",
    body: `<section class="section policy-content"><h2>Terms to confirm before launch</h2><ul><li>Booking, cancellation and diagnostic-fee rules.</li><li>Emergency availability and response expectations.</li><li>Warranty scope, duration, exclusions and claims process.</li><li>Promotion validity, eligibility and stacking restrictions.</li><li>Financing partners, approval criteria and required disclosures.</li></ul><p class="validation-note">[LEGAL REVIEW REQUIRED BEFORE COMMERCIAL USE]</p></section>`
  },
  {
    file: "accessibility.html",
    nav: "none",
    title: "Accessibility Statement | Electrician On Call Concept",
    description: "Accessibility targets and contact alternatives for the Electrician On Call concept prototype.",
    eyebrow: "Accessibility target",
    headline: "Designed toward WCAG 2.2 AA from the first component.",
    lead: "The concept uses semantic structure, keyboard access, visible focus, labeled controls and reduced-motion support. Continued testing is required as content changes.",
    body: `<section class="section policy-content"><h2>Commitments in this prototype</h2><ul><li>One H1 per page and sequential section headings.</li><li>Keyboard-operable navigation and visible focus indicators.</li><li>Labels that remain visible when fields contain text.</li><li>Touch targets of at least 44 CSS pixels.</li><li>No essential information communicated only by color or imagery.</li><li>A phone and email alternative for access feedback after owner confirmation.</li></ul></section>`
  },
  {
    file: "404.html",
    nav: "none",
    title: "Page Not Found | Electrician On Call Concept",
    description: "Return to the Electrician On Call concept homepage or choose a service route.",
    eyebrow: "404 / Route not found",
    headline: "This page is not on the work order.",
    lead: "Return to the homepage, choose a service, or use one of the published contact routes.",
    body: `<section class="section not-found-actions"><a class="button button--primary" href="index.html">Back to homepage</a><a class="button button--secondary" href="contact.html">Contact options</a></section>`
  }
];
