# NDS Patterns Catalog (`faq`, `meet-the-leadership`, `person-card`, `office-location`, `map-embed`)

Patterns show how NDS components combine for common government agency tasks and page sections. Note that `faq`, `meet-the-leadership`, `person-card`, and `map-embed` live in NDS Core (HTML/CSS/WordPress) rather than `@nigerian-design-system/react`.

---

## faq

**Description:** A section of common questions and short answers, optionally grouped by topic tabs.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | string | false | `"Frequently asked questions"` |  | false | The section heading. |
| `body` | string | false |  |  | false | A short intro under the heading. |
| `showTabs` | boolean | false | `true` |  | false | Topic tabs. Turn off for a short list on one topic. |
| `items` | array | true |  |  | false | Each question becomes an accordion item. Items may include a topic when tabs are on. |

#### Canonical HTML Template (`faq.html`)

```html
<!--
  NDS FAQ — page pattern markup contract.
  Section: heading + optional intro, then accordion questions. Optional topic tabs (nds-tabs).
  Each question is an nds-accordion item: button aria-expanded inside a heading, answer in a region.
  Stacked layout on every screen: title and intro at the top, then tabs (optional), then questions.
  Tabs optional.
  Design: https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=900-192570
-->

<!-- @example with-tabs -->
<section class="nds-faq" aria-labelledby="{{titleId}}">
  <div class="nds-faq__intro">
    <h2 class="nds-faq__title" id="{{titleId}}">{{title}}</h2>
    <p class="nds-faq__body">{{body}}</p>
  </div>
  <div class="nds-faq__main">
    <div class="nds-tabs nds-tabs--enhanced">
      <div class="nds-tabs__bar">
        <div class="nds-tabs__list" role="tablist" aria-label="{{tabsLabel}}">
          <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-1" aria-selected="true" aria-controls="{{idPrefix}}-panel-1" tabindex="0">General</button>
          <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-2" aria-selected="false" aria-controls="{{idPrefix}}-panel-2" tabindex="-1">IT Project Clearance</button>
          <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-3" aria-selected="false" aria-controls="{{idPrefix}}-panel-3" tabindex="-1">IICP Registration</button>
          <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-4" aria-selected="false" aria-controls="{{idPrefix}}-panel-4" tabindex="-1">Scholarship</button>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-1" aria-labelledby="{{idPrefix}}-tab-1" tabindex="0">
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="{{idPrefix}}-q1-trigger" aria-expanded="false" aria-controls="{{idPrefix}}-q1-panel">
                <span class="nds-accordion__title">Placeholder title text here</span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small"></use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="{{idPrefix}}-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">Placeholder content here. Add anything you’d like the user to reveal when this section expands.</div>
            </div>
          </div>
          <div class="nds-accordion nds-accordion--open">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="{{idPrefix}}-q2-trigger" aria-expanded="true" aria-controls="{{idPrefix}}-q2-panel">
                <span class="nds-accordion__title">Placeholder title text here</span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-minus-small"></use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="{{idPrefix}}-q2-panel" class="nds-accordion__panel">
              <div class="nds-accordion__content">Placeholder content here. Add anything you’d like the user to reveal when this section expands.</div>
            </div>
          </div>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-2" aria-labelledby="{{idPrefix}}-tab-2" tabindex="0" hidden>
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="{{idPrefix}}-it-q1-trigger" aria-expanded="false" aria-controls="{{idPrefix}}-it-q1-panel">
                <span class="nds-accordion__title">Placeholder title text here</span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small"></use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="{{idPrefix}}-it-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">Placeholder content here. Add anything you’d like the user to reveal when this section expands.</div>
            </div>
          </div>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-3" aria-labelledby="{{idPrefix}}-tab-3" tabindex="0" hidden>
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="{{idPrefix}}-iicp-q1-trigger" aria-expanded="false" aria-controls="{{idPrefix}}-iicp-q1-panel">
                <span class="nds-accordion__title">Placeholder title text here</span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small"></use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="{{idPrefix}}-iicp-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">Placeholder content here. Add anything you’d like the user to reveal when this section expands.</div>
            </div>
          </div>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-4" aria-labelledby="{{idPrefix}}-tab-4" tabindex="0" hidden>
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="{{idPrefix}}-sch-q1-trigger" aria-expanded="false" aria-controls="{{idPrefix}}-sch-q1-panel">
                <span class="nds-accordion__title">Placeholder title text here</span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small"></use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="{{idPrefix}}-sch-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">Placeholder content here. Add anything you’d like the user to reveal when this section expands.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- @end -->

<!-- @example without-tabs -->
<section class="nds-faq" aria-labelledby="{{titleId}}">
  <div class="nds-faq__intro">
    <h2 class="nds-faq__title" id="{{titleId}}">{{title}}</h2>
    <p class="nds-faq__body">{{body}}</p>
  </div>
  <div class="nds-faq__main">
    <div class="nds-accordion-group">
      <div class="nds-accordion">
        <h3 class="nds-accordion__heading">
          <button type="button" class="nds-accordion__trigger" id="{{idPrefix}}-q1-trigger" aria-expanded="false" aria-controls="{{idPrefix}}-q1-panel">
            <span class="nds-accordion__title">Placeholder title text here</span>
            <span class="nds-accordion__icon-wrap" aria-hidden="true">
              <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-plus-small"></use>
              </svg>
            </span>
          </button>
        </h3>
        <div id="{{idPrefix}}-q1-panel" class="nds-accordion__panel" hidden>
          <div class="nds-accordion__content">Placeholder content here. Add anything you’d like the user to reveal when this section expands.</div>
        </div>
      </div>
      <div class="nds-accordion nds-accordion--open">
        <h3 class="nds-accordion__heading">
          <button type="button" class="nds-accordion__trigger" id="{{idPrefix}}-q2-trigger" aria-expanded="true" aria-controls="{{idPrefix}}-q2-panel">
            <span class="nds-accordion__title">Placeholder title text here</span>
            <span class="nds-accordion__icon-wrap" aria-hidden="true">
              <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-minus-small"></use>
              </svg>
            </span>
          </button>
        </h3>
        <div id="{{idPrefix}}-q2-panel" class="nds-accordion__panel">
          <div class="nds-accordion__content">Placeholder content here. Add anything you’d like the user to reveal when this section expands.</div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html ()
```html
<section class="nds-faq" aria-labelledby="faq-demo-title">
  <div class="nds-faq__intro">
    <h2 class="nds-faq__title" id="faq-demo-title">
      Frequently asked questions
    </h2>
    <p class="nds-faq__body">
      Answers to common questions about our services.
    </p>
  </div>
  <div class="nds-faq__main">
    <div class="nds-tabs nds-tabs--enhanced">
      <div class="nds-tabs__bar">
        <div class="nds-tabs__list" role="tablist" aria-label="FAQ topics">
          <button type="button" class="nds-tabs__tab" role="tab" id="faq-demo-tab-1" aria-selected="true" aria-controls="faq-demo-panel-1" tabindex="0">
            General
          </button>
          <button type="button" class="nds-tabs__tab" role="tab" id="faq-demo-tab-2" aria-selected="false" aria-controls="faq-demo-panel-2" tabindex="-1">
            IT Project Clearance
          </button>
          <button type="button" class="nds-tabs__tab" role="tab" id="faq-demo-tab-3" aria-selected="false" aria-controls="faq-demo-panel-3" tabindex="-1">
            IICP Registration
          </button>
          <button type="button" class="nds-tabs__tab" role="tab" id="faq-demo-tab-4" aria-selected="false" aria-controls="faq-demo-panel-4" tabindex="-1">
            Scholarship
          </button>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="faq-demo-panel-1" aria-labelledby="faq-demo-tab-1" tabindex="0">
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-q1-trigger" aria-expanded="false" aria-controls="faq-demo-q1-panel">
                <span class="nds-accordion__title">
                  Who can use this service?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">
                Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.
              </div>
            </div>
          </div>
          <div class="nds-accordion nds-accordion--open">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-q2-trigger" aria-expanded="true" aria-controls="faq-demo-q2-panel">
                <span class="nds-accordion__title">
                  What do I need before I start?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-minus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-q2-panel" class="nds-accordion__panel">
              <div class="nds-accordion__content">
                Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="faq-demo-panel-2" aria-labelledby="faq-demo-tab-2" tabindex="0" hidden>
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-t2-q1-trigger" aria-expanded="false" aria-controls="faq-demo-t2-q1-panel">
                <span class="nds-accordion__title">
                  What is IT project clearance?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-t2-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">
                It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins.
              </div>
            </div>
          </div>
          <div class="nds-accordion nds-accordion--open">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-t2-q2-trigger" aria-expanded="true" aria-controls="faq-demo-t2-q2-panel">
                <span class="nds-accordion__title">
                  Which projects need clearance?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-minus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-t2-q2-panel" class="nds-accordion__panel">
              <div class="nds-accordion__content">
                Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="faq-demo-panel-3" aria-labelledby="faq-demo-tab-3" tabindex="0" hidden>
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-t3-q1-trigger" aria-expanded="false" aria-controls="faq-demo-t3-q1-panel">
                <span class="nds-accordion__title">
                  Who needs to register?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-t3-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">
                Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority.
              </div>
            </div>
          </div>
          <div class="nds-accordion nds-accordion--open">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-t3-q2-trigger" aria-expanded="true" aria-controls="faq-demo-t3-q2-panel">
                <span class="nds-accordion__title">
                  What documents do I need?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-minus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-t3-q2-panel" class="nds-accordion__panel">
              <div class="nds-accordion__content">
                Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="nds-tabs__panel" role="tabpanel" id="faq-demo-panel-4" aria-labelledby="faq-demo-tab-4" tabindex="0" hidden>
        <div class="nds-accordion-group">
          <div class="nds-accordion">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-t4-q1-trigger" aria-expanded="false" aria-controls="faq-demo-t4-q1-panel">
                <span class="nds-accordion__title">
                  Who can apply for a scholarship?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-plus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-t4-q1-panel" class="nds-accordion__panel" hidden>
              <div class="nds-accordion__content">
                Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements.
              </div>
            </div>
          </div>
          <div class="nds-accordion nds-accordion--open">
            <h3 class="nds-accordion__heading">
              <button type="button" class="nds-accordion__trigger" id="faq-demo-t4-q2-trigger" aria-expanded="true" aria-controls="faq-demo-t4-q2-panel">
                <span class="nds-accordion__title">
                  When do applications open?
                </span>
                <span class="nds-accordion__icon-wrap" aria-hidden="true">
                  <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
                    <use href="#nds-icon-minus-small">
                    </use>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="faq-demo-t4-q2-panel" class="nds-accordion__panel">
              <div class="nds-accordion__content">
                Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

```scss
.nds-faq {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--nds-spacing-400);
  width: 100%;
  max-width: var(--nds-grid-container-max);
  margin-inline: auto;

  &__intro {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    width: 100%;
    min-width: 0;
  }

  /* Title at the top — headline/large matches the Figma pattern (40px). */
  &__title {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-headline-large-size);
    font-weight: var(--nds-typography-weight-bold);
    line-height: var(--nds-typography-headline-large-line-height);
    letter-spacing: var(--nds-typography-headline-large-letter-spacing);
    color: var(--nds-color-text-primary);
    overflow-wrap: anywhere;
  }

  &__body {
    margin: 0;
    width: 100%;
    max-width: 40rem;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    color: var(--nds-color-text-secondary);
    overflow-wrap: anywhere;
  }

  &__main {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-200);
    min-width: 0;
    width: 100%;
  }

  .nds-tabs {
    width: 100%;
  }

  /* Docs / Figma: questions sit under the tabs; no repeated topic heading. */
  .nds-tabs__panel {
    padding-block-start: var(--nds-spacing-200);
  }

  .nds-accordion-group {
    width: 100%;
    max-width: 50rem;
    gap: var(--nds-spacing-100);
  }

  .nds-accordion__title {
    font-weight: var(--nds-typography-weight-semibold);
  }
}
```

#### Documentation Guidance & Accessibility

- [Patterns](/patterns/faq/)
- FAQ

# FAQ
 A section of common questions and short answers, grouped by topic, so people can find an answer
without contacting the office.

 Updated 12 November 2026

#### Live example

 FAQ
Reset

#### Frequently asked questions

 Answers to common questions about our services.

 General
 IT Project Clearance
 IICP Registration
 Scholarship

#### Who can use this service?

 Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.

#### What do I need before I start?

 Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.

#### What is IT project clearance?

 It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins.

#### Which projects need clearance?

 Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you.

#### Who needs to register?

 Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority.

#### What documents do I need?

 Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF.

#### Who can apply for a scholarship?

 Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements.

#### When do applications open?

 Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted.

 Controls
Reset

 | Property | Control | What it does |
| Device | Desktop Select an option Desktop Mobile | Desktop is the full-width stacked layout; mobile is a narrow column. |
| Tabs | On Off | Topic tabs above the questions. |
| Title | | The section heading. |

 \n \n
#### \n Frequently asked questions\n
\n \n Answers to common questions about our services.\n

\n
\n \n \n \n \n \n General\n \n \n IT Project Clearance\n \n \n IICP Registration\n \n \n Scholarship\n \n
\n
\n \n \n \n
#### \n \n \n Who can use this service?\n \n \n \n \n \n
\n \n \n Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.\n
\n
\n
\n \n
#### \n \n \n What do I need before I start?\n \n \n \n \n \n
\n \n \n Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.\n
\n
\n
\n
\n
\n \n \n \n
#### \n \n \n What is IT project clearance?\n \n \n \n \n \n
\n \n \n It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins.\n
\n
\n
\n \n
#### \n \n \n Which projects need clearance?\n \n \n \n \n \n
\n \n \n Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you.\n
\n
\n
\n
\n
\n \n \n \n
#### \n \n \n Who needs to register?\n \n \n \n \n \n
\n \n \n Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority.\n
\n
\n
\n \n
#### \n \n \n What documents do I need?\n \n \n \n \n \n
\n \n \n Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF.\n
\n
\n
\n
\n
\n \n \n \n
#### \n \n \n Who can apply for a scholarship?\n \n \n \n \n \n
\n \n \n Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements.\n
\n
\n
\n \n
#### \n \n \n When do applications open?\n \n \n \n \n \n
\n \n \n Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted.\n
\n
\n
\n
\n
\n
\n
\n ","lang":"html"}]}]"> FAQ

 Copy HTML

 ` Frequently asked questions Answers to common questions about our services. General IT Project Clearance IICP Registration Scholarship Who can use this service? Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start. What do I need before I start? Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents. What is IT project clearance? It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins. Which projects need clearance? Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you. Who needs to register? Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority. What documents do I need? Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF. Who can apply for a scholarship? Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements. When do applications open? Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted. `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use an FAQ section for questions people really ask, from calls, emails and searches. Group them by
topic, keep each answer short, and link to the full guidance.

#### Use an FAQ section for

- Questions people ask the office again and again
- A service or programme page, after the main content
- Short answers, with a link to more detail
#### Don’t use an FAQ section for

- Information people need before they start (put it on the page)
- Long guidance (write a page for it)
- Questions nobody asks

#### Variants
 One pattern for desktop and mobile. Topic tabs are optional.

#### Frequently asked questions

 Answers to common questions about our services.

 General
 IT Project Clearance
 IICP Registration
 Scholarship

#### Who can use this service?

 Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.

#### What do I need before I start?

 Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.

#### What is IT project clearance?

 It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins.

#### Which projects need clearance?

 Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you.

#### Who needs to register?

 Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority.

#### What documents do I need?

 Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF.

#### Who can apply for a scholarship?

 Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements.

#### When do applications open?

 Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted.

#### Desktop, with tabs
 Title at the top, then topic tabs, then questions.

#### Frequently asked questions

 Answers to common questions about our services.

#### Who can use this service?

 Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.

#### What do I need before I start?

 Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.

#### Desktop, without tabs
 For a short list of questions on one topic.

#### Frequently asked questions

 Answers to common questions about our services.

 General
 IT Project Clearance
 IICP Registration
 Scholarship

#### Who can use this service?

 Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.

#### What do I need before I start?

 Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.

#### What is IT project clearance?

 It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins.

#### Which projects need clearance?

 Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you.

#### Who needs to register?

 Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority.

#### What documents do I need?

 Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF.

#### Who can apply for a scholarship?

 Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements.

#### When do applications open?

 Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted.

#### Mobile
 The heading sits above the questions. Tabs scroll sideways if they don’t fit.

#### Specifications
 The properties of nds-faq. The same in HTML, WordPress and React.

 FAQ properties | Property | Type | Possible values | Description |
| title | string | Frequently asked questions default | The section heading. |
| body | string | Answers to common questions about our services. | A short intro under the heading. |
| showTabs | boolean | true default false | Topic tabs. Turn off for a short list on one topic. |
| items | array | { question, answer, topic } | Each question becomes an accordion item. |

In code, each question is an Accordion item: a ` ` inside a
 heading, with the answer in a region below. Topic tabs use the Tabs component.

#### Tokens
 FAQ tokens and contrast | Part | Token | Contrast on the page |
| Questions | Accordion component | — |
| Topic tabs | Tabs component | — |
| Heading and intro | text/primary, text/secondary | 17.6:1 · 6.6:1 |
| Answers | text/primary, Body/medium | 17.6:1 |

#### Use cases

#### Do

#### Frequently asked questions

 Answers to common questions about our services.

 General
 IT Project Clearance
 IICP Registration
 Scholarship

#### Who can use this service?

 Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.

#### What do I need before I start?

 Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.

#### How will I know my application was received?

 You get a reference number on screen and a confirmation by email or SMS. Keep it so you can track progress or ask for help.

#### Where can I get help?

 Use the contact details on the Contact us page. Quote your reference number so we can find your record faster.

#### What is IT project clearance?

 It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins.

#### Which projects need clearance?

 Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you.

#### What should my application include?

 A short project description, the budget, the delivery timeline and the name of the officer responsible.

#### How long does a decision take?

 The expected time is shown when you submit. We will contact you if we need more information.

#### Who needs to register?

 Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority.

#### What documents do I need?

 Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF.

#### Does registration expire?

 Yes. Your registration shows an expiry date, and we remind you by email before it ends.

#### Can I update my details after registering?

 Yes. Sign in, open your profile and change your contact or service details. Some changes need a document to confirm them.

#### Who can apply for a scholarship?

 Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements.

#### When do applications open?

 Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted.

#### What documents do I need to apply?

 Proof of admission, your most recent results and a valid means of identification. Upload each as a PDF or image.

#### How are winners chosen and told?

 A review panel scores each application against the published criteria. We contact successful applicants by email and phone.

 Group questions by topic, and write them the way people ask them.

#### Don’t

#### Frequently asked questions

 Answers to common questions about our services.

 General
 IT Project Clearance
 IICP Registration
 Scholarship

#### Who can use this service?

 Any Nigerian citizen or registered organisation can apply. Check the eligibility notes on the service page before you start.

#### What do I need before I start?

 Have your National Identification Number (NIN) and a working phone number or email address ready. Some services also ask for supporting documents.

#### How will I know my application was received?

 You get a reference number on screen and a confirmation by email or SMS. Keep it so you can track progress or ask for help.

#### Where can I get help?

 Use the contact details on the Contact us page. Quote your reference number so we can find your record faster.

#### What is IT project clearance?

 It is an approval step for government IT projects. You tell us what you plan to build or buy, and we check it against national standards before work begins.

#### Which projects need clearance?

 Any IT project run or funded by a federal agency. If you are not sure, send the project summary and we will tell you.

#### What should my application include?

 A short project description, the budget, the delivery timeline and the name of the officer responsible.

#### How long does a decision take?

 The expected time is shown when you submit. We will contact you if we need more information.

#### Who needs to register?

 Organisations that provide IT services to government should register. Individuals applying on behalf of an organisation need a letter of authority.

#### What documents do I need?

 Your certificate of incorporation, tax clearance and a list of the services you offer. Upload each as a PDF.

#### Does registration expire?

 Yes. Your registration shows an expiry date, and we remind you by email before it ends.

#### Can I update my details after registering?

 Yes. Sign in, open your profile and change your contact or service details. Some changes need a document to confirm them.

#### Who can apply for a scholarship?

 Nigerian students who meet the criteria on the scholarship page. Each call for applications lists its own requirements.

#### When do applications open?

 Dates are announced on the scholarship page and by email to subscribers. Late applications are not accepted.

#### What documents do I need to apply?

 Proof of admission, your most recent results and a valid means of identification. Upload each as a PDF or image.

#### How are winners chosen and told?

 A review panel scores each application against the published criteria. We contact successful applicants by email and phone.

 Don’t open every answer by default. Let people open the ones they need.

#### Layout
 Where the FAQ section sits and how it’s arranged.

 After the main content
Near the end of a service or programme page, before contact details.

 Title at the top
Title and intro sit above the questions on every screen. Topic tabs (optional) sit between them.

 About 4 to 8 questions
For more, group them by topic with tabs.

#### Copywriting
 How to write questions and answers.

 Ask in people’s own words “How long does a passport take?”, not “Processing times”.

 Answer in the first sentence Then add detail or a link.
 Link to the full guidance An FAQ is a shortcut, not the only place the answer lives.

#### Examples
 FAQ copywriting examples | Write | Don’t write | Why |
| How long does a passport take? | Processing timelines | Uses people’s own words. |
| It takes about 6 weeks. | Processing times vary depending on several factors. | Answers first. |
| Read how to renew a passport | Click here | Says where the link goes. |

#### Accessibility
 Each question is an accordion button inside a heading, so screen readers can list the questions and
open them one by one.

 Keyboard interaction for FAQ | Key | What it does |
| Tab | Moves between questions and tabs. |
| Enter / Space | Opens or closes the answer. |
| ← → | Moves between topic tabs. |

-
 Questions are buttons inside headings, in page order (WCAG 1.3.1, 2.4.6).
-
 Open or closed is announced with aria-expanded (WCAG 4.1.2).
-
 The plus and minus icons are not the only sign: the answer shows or hides (WCAG 1.4.1).
-
 Tabs follow the Tabs component, with arrow-key movement (WCAG 2.1.1).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Website — FAQ documentation](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=900-192570&m=dev) figma.com

---

## meet-the-leadership

**Description:** Introduce leaders: a short preview on the home page or the full searchable list in About.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | string | true |  |  | false | Section heading (h2), e.g. Meet the leadership or a committee name. |
| `view` | enum | false | `"preview"` | `preview`, `all` | false | preview shows up to four people and a view-all link; all lists everyone with search. |
| `lead` | string | false |  |  | false | Optional intro sentence, about 80 characters. |
| `people` | array | true |  |  | false | Leaders in protocol order. Each item has name, role, photo, and href. Do not sort alphabetically. |

#### Canonical HTML Template (`meet-the-leadership.html`)

```html
<!--
  NDS Meet the leadership — page pattern markup contract.
  Preview: up to four nds-person-card items and a link to everyone. View all: searchable grid, sticky header.
  Cards stay in a ul; each card is one a. Search filtering and live counts are added in JS (React, WordPress, etc.).
  Design: https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-152289
-->

<!-- @example preview -->
<section class="nds-meet-the-leadership nds-meet-the-leadership--preview" aria-labelledby="meet-leadership-title-preview">
  <div class="nds-meet-the-leadership__header">
    <div class="nds-meet-the-leadership__intro">
      <h2 class="nds-meet-the-leadership__title" id="meet-leadership-title-preview">{{title}}</h2>
      <p class="nds-meet-the-leadership__lead">{{lead}}</p>
    </div>
    <div class="nds-meet-the-leadership__toolbar">
      <a href="{{viewAllHref}}" class="nds-button nds-button--primary nds-button--md">
        {{viewAllLabel}}
        <svg class="nds-button__icon" aria-hidden="true" focusable="false" width="16" height="16">
          <use href="{{iconHref}}"></use>
        </svg>
      </a>
    </div>
  </div>
  <ul class="nds-meet-the-leadership__grid">
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/ada-okafor/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Ada Okafor</span>
          </span>
          <span class="nds-person-card__role">Director, Public Health</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/chidi-nwosu/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Chidi Nwosu</span>
          </span>
          <span class="nds-person-card__role">Director, Digital Services</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/fatima-bello/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Fatima Bello</span>
          </span>
          <span class="nds-person-card__role">Head of Communications</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/ibrahim-sule/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Ibrahim Sule</span>
          </span>
          <span class="nds-person-card__role">Chief Finance Officer</span>
        </span>
      </a>
    </li>
  </ul>
</section>
<!-- @end -->

<!-- @example view-all -->
<section class="nds-meet-the-leadership nds-meet-the-leadership--all" aria-labelledby="meet-leadership-title-all">
  <div class="nds-meet-the-leadership__header">
    <div class="nds-meet-the-leadership__intro">
      <h2 class="nds-meet-the-leadership__title" id="meet-leadership-title-all">{{title}}</h2>
      <p class="nds-meet-the-leadership__lead">{{lead}}</p>
    </div>
    <div class="nds-meet-the-leadership__toolbar">
      <div class="nds-text-input nds-text-input--search">
        <label class="nds-text-input__label nds-sr-only" for="{{searchInputId}}">{{searchLabel}}</label>
        <div class="nds-text-input__control-wrap">
          <input
            class="nds-text-input__control"
            type="search"
            id="{{searchInputId}}"
            name="{{searchName}}"{{searchPlaceholderAttr}}{{searchValueAttr}}
          />
          <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}">
            <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
              <use href="{{searchIconHref}}"></use>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
  <p class="nds-sr-only nds-meet-the-leadership__status" aria-live="polite" aria-atomic="true">{{statusMessage}}</p>
  <ul class="nds-meet-the-leadership__grid">
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/ada-okafor/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Ada Okafor</span>
          </span>
          <span class="nds-person-card__role">Director, Public Health</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/chidi-nwosu/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Chidi Nwosu</span>
          </span>
          <span class="nds-person-card__role">Director, Digital Services</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/fatima-bello/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Fatima Bello</span>
          </span>
          <span class="nds-person-card__role">Head of Communications</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/ibrahim-sule/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Ibrahim Sule</span>
          </span>
          <span class="nds-person-card__role">Chief Finance Officer</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/ngozi-eze/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Ngozi Eze</span>
          </span>
          <span class="nds-person-card__role">Director, Policy</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/yusuf-garba/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Yusuf Garba</span>
          </span>
          <span class="nds-person-card__role">Director, Operations</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/amina-hassan/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Amina Hassan</span>
          </span>
          <span class="nds-person-card__role">Head of Legal</span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/kunle-adeyemi/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Kunle Adeyemi</span>
          </span>
          <span class="nds-person-card__role">Director, Strategy</span>
        </span>
      </a>
    </li>
  </ul>
</section>
<!-- @end -->

<!-- @example searching -->
<section class="nds-meet-the-leadership nds-meet-the-leadership--all" aria-labelledby="meet-leadership-title-search">
  <div class="nds-meet-the-leadership__header">
    <div class="nds-meet-the-leadership__intro">
      <h2 class="nds-meet-the-leadership__title" id="meet-leadership-title-search">{{title}}</h2>
      <p class="nds-meet-the-leadership__lead">{{lead}}</p>
    </div>
    <div class="nds-meet-the-leadership__toolbar">
      <div class="nds-text-input nds-text-input--search">
        <label class="nds-text-input__label nds-sr-only" for="{{searchInputId}}">{{searchLabel}}</label>
        <div class="nds-text-input__control-wrap">
          <input
            class="nds-text-input__control"
            type="search"
            id="{{searchInputId}}"
            name="{{searchName}}"{{searchPlaceholderAttr}}{{searchValueAttr}}
          />
          <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}">
            <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
              <use href="{{searchIconHref}}"></use>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
  <p class="nds-sr-only nds-meet-the-leadership__status" aria-live="polite" aria-atomic="true">{{statusMessage}}</p>
  <ul class="nds-meet-the-leadership__grid">
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/lorem-adebayo/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">Agency</span>
            </span>
            <span class="nds-person-card__name">Lorem Adebayo</span>
          </span>
          <span class="nds-person-card__role">Director, Public Health</span>
        </span>
      </a>
    </li>
  </ul>
</section>
<!-- @end -->

<!-- @example no-results -->
<section class="nds-meet-the-leadership nds-meet-the-leadership--all" aria-labelledby="meet-leadership-title-empty">
  <div class="nds-meet-the-leadership__header">
    <div class="nds-meet-the-leadership__intro">
      <h2 class="nds-meet-the-leadership__title" id="meet-leadership-title-empty">{{title}}</h2>
      <p class="nds-meet-the-leadership__lead">{{lead}}</p>
    </div>
    <div class="nds-meet-the-leadership__toolbar">
      <div class="nds-text-input nds-text-input--search">
        <label class="nds-text-input__label nds-sr-only" for="{{searchInputId}}">{{searchLabel}}</label>
        <div class="nds-text-input__control-wrap">
          <input
            class="nds-text-input__control"
            type="search"
            id="{{searchInputId}}"
            name="{{searchName}}"{{searchPlaceholderAttr}}{{searchValueAttr}}
          />
          <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}">
            <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
              <use href="{{searchIconHref}}"></use>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
  <p class="nds-sr-only nds-meet-the-leadership__status" aria-live="polite" aria-atomic="true">{{statusMessage}}</p>
  <div class="nds-meet-the-leadership__empty">
    <p class="nds-meet-the-leadership__empty-title">No results found for “{{searchQuery}}”</p>
    <p class="nds-meet-the-leadership__empty-hint">Check the spelling, or try a different name or role.</p>
  </div>
</section>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html ()
```html
<section class="nds-meet-the-leadership nds-meet-the-leadership--preview" aria-labelledby="meet-leadership-title-preview">
  <div class="nds-meet-the-leadership__header">
    <div class="nds-meet-the-leadership__intro">
      <h2 class="nds-meet-the-leadership__title" id="meet-leadership-title-preview">
        Meet the leadership
      </h2>
      <p class="nds-meet-the-leadership__lead">
        The people who lead the organisation and the work we do for citizens.
      </p>
    </div>
    <div class="nds-meet-the-leadership__toolbar">
      <a href="/about/leadership/" class="nds-button nds-button--primary nds-button--md">
        View all leadership
        <svg class="nds-button__icon" aria-hidden="true" focusable="false" width="16" height="16">
          <use href="#nds-icon-arrow-right">
          </use>
        </svg>
      </a>
    </div>
  </div>
  <ul class="nds-meet-the-leadership__grid">
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/ada-okafor/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">
                Agency
              </span>
            </span>
            <span class="nds-person-card__name">
              Ada Okafor
            </span>
          </span>
          <span class="nds-person-card__role">
            Director, Public Health
          </span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/chidi-nwosu/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">
                Agency
              </span>
            </span>
            <span class="nds-person-card__name">
              Chidi Nwosu
            </span>
          </span>
          <span class="nds-person-card__role">
            Director, Digital Services
          </span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/fatima-bello/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">
                Agency
              </span>
            </span>
            <span class="nds-person-card__name">
              Fatima Bello
            </span>
          </span>
          <span class="nds-person-card__role">
            Head of Communications
          </span>
        </span>
      </a>
    </li>
    <li class="nds-meet-the-leadership__item">
      <a class="nds-person-card" href="/about/leadership/ibrahim-sule/">
        <span class="nds-person-card__media">
          <img class="nds-person-card__photo" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" decoding="async" />
        </span>
        <span class="nds-person-card__body">
          <span class="nds-person-card__header">
            <span class="nds-badge nds-badge--standard nds-badge--neutral">
              <span class="nds-badge__label">
                Agency
              </span>
            </span>
            <span class="nds-person-card__name">
              Ibrahim Sule
            </span>
          </span>
          <span class="nds-person-card__role">
            Chief Finance Officer
          </span>
        </span>
      </a>
    </li>
  </ul>
</section>
```

```scss
.nds-meet-the-leadership {
  --nds-meet-the-leadership-sticky-offset: var(--nds-spacing-800);

  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-300);
  width: 100%;
  max-width: var(--nds-grid-container-max);
  margin-inline: auto;
  scroll-padding-top: var(--nds-meet-the-leadership-sticky-offset);

  &__header {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    flex-direction: column;
    align-items: stretch;
    justify-content: space-between;
    gap: var(--nds-spacing-300);
    padding-block: var(--nds-spacing-200);
    background-color: var(--nds-color-surface-canvas);
  }

  &__intro {
    display: flex;
    flex: 1 1 16rem;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    min-width: 0;
  }

  &__title {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-title-large-size);
    font-weight: var(--nds-typography-title-large-weight);
    line-height: var(--nds-typography-title-large-line-height);
    letter-spacing: var(--nds-typography-title-large-letter-spacing);
    color: var(--nds-color-text-primary);
    overflow-wrap: anywhere;
  }

  &__lead {
    margin: 0;
    width: 100%;
    max-width: 40rem;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
    overflow-wrap: anywhere;
  }

  &__toolbar {
    flex-shrink: 0;
    display: flex;
    align-items: flex-end;
    width: 100%;
    max-width: 100%;

    .nds-text-input--search {
      width: min(100%, 22.5rem);
    }
  }

  &--preview &__toolbar {
    .nds-button {
      width: 100%;
      justify-content: center;
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--nds-spacing-150);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    margin: 0;
    padding: 0;
    min-width: 0;
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--nds-spacing-100);
    padding-block: var(--nds-spacing-400);
    text-align: center;
  }

  &__empty-title {
    margin: 0;
    font-size: var(--nds-typography-title-large-size);
    font-weight: var(--nds-typography-title-large-weight);
    line-height: var(--nds-typography-title-large-line-height);
    letter-spacing: var(--nds-typography-title-large-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__empty-hint {
    margin: 0;
    max-width: 24rem;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  @media (min-width: 48rem) {
    gap: var(--nds-spacing-400);

    &__header {
      flex-direction: row;
      align-items: flex-end;
    }

    &__toolbar,
    &--preview &__toolbar {
      width: auto;

      .nds-button {
        width: auto;
        justify-content: flex-start;
      }
    }

    &__title {
      font-size: var(--nds-typography-headline-medium-size);
      font-weight: var(--nds-typography-headline-medium-weight);
      line-height: var(--nds-typography-headline-medium-line-height);
      letter-spacing: var(--nds-typography-headline-medium-letter-spacing);
    }

    &__lead {
      font-size: var(--nds-typography-body-medium-size);
      font-weight: var(--nds-typography-body-medium-weight);
      line-height: var(--nds-typography-body-medium-line-height);
      letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    }

    &__grid {
      gap: var(--nds-spacing-300);
    }

    &--preview &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &--all &__grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (min-width: 80rem) {
    &--preview &__grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    &--all &__grid {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
  }

}
```

#### Documentation Guidance & Accessibility

- [Patterns](/patterns/faq/)
- Meet the leadership

# Meet the leadership
 A section of people cards that introduces the organisation’s leaders. Preview shows 3 or 4 on the
home page; View all lists everyone in the About section, with search.

 Updated 6 November 2026

#### Live example

 Meet the leadership
Reset

#### Meet the leadership

 The people who lead the organisation and the work we do for citizens.

 [View all members](/about/leadership/)

-
 [Agency Full name Position or Role](/about/leadership/ada-okafor/)

-
 [Agency Full name Position or Role](/about/leadership/chidi-nwosu/)

-
 [Agency Full name Position or Role](/about/leadership/fatima-bello/)

-
 [Agency Full name Position or Role](/about/leadership/ibrahim-sule/)

 Controls
Reset

 | Property | Control | Use |
| View | Preview Select an option Preview View all Searching No results | Preview, view all, searching or no results. |
| Title | | “Meet the leadership” or the group’s name. |
| Device | Desktop Select an option Desktop Mobile | Desktop or mobile. |

 \n \n \n
#### \n Meet the leadership\n
\n \n The people who lead the organisation and the work we do for citizens.\n

\n
\n \n \n View all leadership\n \n \n
\n
\n \n
- \n \n \n \n \n \n \n \n \n Agency\n \n \n \n Ada Okafor\n \n \n \n Director, Public Health\n \n \n \n \n
- \n \n \n \n \n \n \n \n \n Agency\n \n \n \n Chidi Nwosu\n \n \n \n Director, Digital Services\n \n \n \n \n
- \n \n \n \n \n \n \n \n \n Agency\n \n \n \n Fatima Bello\n \n \n \n Head of Communications\n \n \n \n \n
- \n \n \n \n \n \n \n \n \n Agency\n \n \n \n Ibrahim Sule\n \n \n \n Chief Finance Officer\n \n \n \n \n \n ","lang":"html"}]}]"> Meet the leadership

 Copy HTML

 ` Meet the leadership The people who lead the organisation and the work we do for citizens. View all leadership Agency Ada Okafor Director, Public Health Agency Chidi Nwosu Director, Digital Services Agency Fatima Bello Head of Communications Agency Ibrahim Sule Chief Finance Officer `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use this pattern to introduce the people who lead the organisation: a short preview on the home page
or a landing page, and the full list in the About section.

#### Use this pattern for

- 3 or 4 senior leaders on the home page (Preview)
- Everyone in the leadership, with search (View all)
- A board or committee, with its own title
#### Don’t use this pattern for

- News, events or other content that isn’t about people
- One leader’s message (use Welcome)
- A large staff directory (use a directory page)

#### Views
 Each card is an `nds-person-card`. The section owns the grid and header; cards stay in a
list.

#### Meet the leadership

 The people who lead the organisation and the work we do for citizens.

 [View all members](/about/leadership/)

-
 [Agency Full name Position or Role](/about/leadership/ada-okafor/)

-
 [Agency Full name Position or Role](/about/leadership/chidi-nwosu/)

-
 [Agency Full name Position or Role](/about/leadership/fatima-bello/)

-
 [Agency Full name Position or Role](/about/leadership/ibrahim-sule/)

#### Preview
 Up to 4 people in one row, with a “View all leadership” link. No search.

#### Meet the leadership

 The people who lead the organisation and the work we do for citizens.

 Search members

 8 members

-
 [Agency Full name Position or Role](/about/leadership/ada-okafor/)

-
 [Agency Full name Position or Role](/about/leadership/chidi-nwosu/)

-
 [Agency Full name Position or Role](/about/leadership/fatima-bello/)

-
 [Agency Full name Position or Role](/about/leadership/ibrahim-sule/)

-
 [Agency Full name Position or Role](/about/leadership/ngozi-eze/)

-
 [Agency Full name Position or Role](/about/leadership/yusuf-garba/)

-
 [Agency Full name Position or Role](/about/leadership/amina-hassan/)

-
 [Agency Full name Position or Role](/about/leadership/kunle-adeyemi/)

#### View all
 Everyone, 5 per row on desktop, with search. No pagination.

#### Meet the leadership

 The people who lead the organisation and the work we do for citizens.

 Search members

 1 member

-
 [Agency Full name Position or Role](/about/leadership/lorem-adebayo/)

#### Searching
 As the user types, the grid filters in place. Unmatched slots stay empty; results keep column order.

#### Meet the leadership

 The people who lead the organisation and the work we do for citizens.

 Search members

 No results found for Biakkk

 No results found for “Biakkk”

 Check the spelling, or try a different name or role.

#### No results
 When search returns nothing, show a message that repeats the term and suggests what to try.

#### Specifications
 The properties of the section. The same in HTML, WordPress and React.

 Meet the leadership properties | Property | Type | Possible values | Description |
| title | string | any text | Required. Section heading (h2). “Meet the leadership” or the group’s name. |
| view | string | preview default all | Preview on the home page; all on About with search. |
| lead | string | any text | Optional. One sentence, about 80 characters. |
| people | array | name · role · photo · href | Leaders in protocol order. Do not sort alphabetically in code. |

The section has an ` `, a search field on View all, and a ` ` of
 cards. Each card is one link to the person’s profile. Announce the result count in a live region while
 searching. Pin the header with `position: sticky` and set `scroll-padding-top` so
 focused cards are never hidden.

#### Tokens
 Meet the leadership tokens and contrast | Part | Token | Contrast on the page |
| Grid | Preview · 4 columns (desktop) · spacing/300 gap 24px · View all · 5 columns · Mobile · 1 column · spacing/150 gap 12px | — |
| Name | text/primary | 17.6:1 |
| Role | text/secondary · up to 3 lines | 6.6:1 |
| Photo | 4:5 head and shoulders · surface/muted fallback · alt="" when decorative | — |
| Badge | nds-badge | 17.2:1 or more |
| Focus ring | border/focus · 3px · around the whole card | 4.5:1 or more |

#### Use cases

#### Do

#### Meet the leadership

 The people who lead the organisation and the work we do for citizens.

 [View all members](/about/leadership/)

-
 [Agency Full name Position or Role](/about/leadership/ada-okafor/)

-
 [Agency Full name Position or Role](/about/leadership/chidi-nwosu/)

-
 [Agency Full name Position or Role](/about/leadership/fatima-bello/)

-
 [Agency Full name Position or Role](/about/leadership/ibrahim-sule/)

 Show 3 or 4 leaders in protocol order, with a link to everyone.

#### Don’t

#### Meet the leadership

 The people who lead the organisation and the work we do for citizens.

 Search members

 8 members

-
 [Agency Full name Position or Role](/about/leadership/ada-okafor/)

-
 [Agency Full name Position or Role](/about/leadership/chidi-nwosu/)

-
 [Agency Full name Position or Role](/about/leadership/fatima-bello/)

-
 [Agency Full name Position or Role](/about/leadership/ibrahim-sule/)

-
 [Agency Full name Position or Role](/about/leadership/ngozi-eze/)

-
 [Agency Full name Position or Role](/about/leadership/yusuf-garba/)

-
 [Agency Full name Position or Role](/about/leadership/amina-hassan/)

-
 [Agency Full name Position or Role](/about/leadership/kunle-adeyemi/)

 Don’t add a carousel, arrows or pagination. View all lists everyone.

#### Layout
 How the section lays out on each screen.

 Preview
Four per row, 24px apart, in a 1200px container. The link to everyone sits in the header row.

 View all
Five per row. Show everyone in rows below. No pagination or “Show more”.

 Tablet
Preview: 2 columns. View all: 3 columns.

 Mobile
One column. Cards go horizontal with the photo on the left. 12px between items.

 Pinned header
The title and search stay pinned while the list scrolls underneath. Add scroll-padding-top so
 focus never hides behind the header.

#### Copywriting
 How to write titles, names and empty states.

 Title “Meet the leadership”, or the name of the group.
 Lead Optional. One sentence, about 80 characters.
 Link “View all leadership”, in Preview only.
 Name Full name with title, up to 2 lines.
 Role Their job in plain words, up to 3 lines.
 No results Repeat what was searched for and suggest what to try next.

#### Examples
 Meet the leadership copywriting examples | Write | Don’t write | Why |
| Meet the leadership | Our team | Says who they are. |
| View all leadership | See more | Names the destination. |
| Honourable Minister of Health | HM | Spelled out. |
| Director, Public Health | DPH | No abbreviations. |
| No results for “Adebayo”. Check the spelling or search by role. | No results | Says what to try. |

#### Accessibility
 The section has a heading, search on View all, and a list of linked cards. Keyboard users move from
search to each card in order.

 Keyboard interaction for Meet the leadership | Key | What it does |
| Tab | Search (View all), then each person card in order. |
| Shift + Tab | Moves back. |
| Enter or Space | Opens the focused person’s profile. |

-
 Use a section with an h2 heading and a list of cards (WCAG 1.3.1).
-
 Announce the result count in a live region while searching (WCAG 4.1.3).
-
 Each card is one link; the person’s name is the accessible name (WCAG 2.4.4).
-
 A pinned header must not hide the focused card (WCAG 2.4.11).
-
 At 200% zoom the grid reflows to one column without horizontal scroll (WCAG 1.4.10).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Website — Meet the leadership documentation](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-152289&m=dev) figma.com

---

## person-card

**Description:** A linked card for one person: photo, optional group badge, name and role. Used inside Meet the leadership and similar lists.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `name` | string | true |  |  | false | Full name with title, up to two lines. Becomes the link accessible name. |
| `role` | string | true |  |  | false | Job title in plain words, up to three lines. |
| `href` | string | true |  |  | false | URL of the person profile. |
| `photoSrc` | string | false |  |  | false | Square head-and-shoulders image (1:1). Use alt="" when the name is visible beside or below the photo. |
| `badgeLabel` | string | false |  |  | false | Optional nds-badge label for agency, board or group. |

#### Canonical HTML Template (`person-card.html`)

```html
<!--
  NDS Person card — canonical markup contract.
  One link to a profile: 1:1 photo, optional badge, name (accessible name) and role.
  Design: 01 Library – Foundations (nds-person-card, node 2544:23207).
-->

<!-- @example default -->
<a class="nds-person-card" href="{{href}}">
  <span class="nds-person-card__media">
    <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
  </span>
  <span class="nds-person-card__body">
    <span class="nds-person-card__header">
      <span class="nds-badge nds-badge--standard nds-badge--neutral">
        <span class="nds-badge__label">{{badgeLabel}}</span>
      </span>
      <span class="nds-person-card__name">{{name}}</span>
    </span>
    <span class="nds-person-card__role">{{role}}</span>
  </span>
</a>
<!-- @end -->

<!-- @example no-badge -->
<a class="nds-person-card" href="{{href}}">
  <span class="nds-person-card__media">
    <img class="nds-person-card__photo" src="{{photoSrc}}" alt="" decoding="async" />
  </span>
  <span class="nds-person-card__body">
    <span class="nds-person-card__name">{{name}}</span>
    <span class="nds-person-card__role">{{role}}</span>
  </span>
</a>
<!-- @end -->
```

```scss
.nds-person-card {
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: 0;
  overflow: hidden;
  border-color: var(--nds-color-border-subtle);
  background-color: var(--nds-color-surface-canvas);
  width: 100%;
  margin: 0;
  padding: 0;
  border: var(--nds-border-width-thin) solid transparent;
  border-radius: var(--nds-radius-050);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-focus);
  }

  &__media {
    display: block;
    flex: 1 1 0;
    flex-shrink: 0;
    width: auto;
    min-width: 0;
    padding-bottom: 0;
  }

  &__photo {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 0;
    background-color: var(--nds-color-surface-muted);
  }

  &__body {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--nds-spacing-100);
    width: auto;
    min-width: 0;
    padding: var(--nds-spacing-200);
  }

  &__header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    width: 100%;
  }

  &__name {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    font-size: var(--nds-typography-title-medium-size);
    font-weight: var(--nds-typography-weight-semibold);
    line-height: var(--nds-typography-title-medium-line-height);
    letter-spacing: var(--nds-typography-title-medium-letter-spacing);
    color: var(--nds-color-text-primary);
    overflow-wrap: anywhere;
  }

  &__role {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    width: 100%;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
    overflow-wrap: anywhere;
  }

  @media (min-width: 48rem) {
    flex-direction: column;
    overflow: visible;
    border-color: transparent;
    background-color: transparent;

    &__media {
      flex: 0 0 auto;
      width: 100%;
      padding-bottom: var(--nds-spacing-200);
    }

    &__photo {
      height: auto;
      min-height: 0;
      border-radius: var(--nds-radius-050);
    }

    &__body {
      flex: 0 0 auto;
      justify-content: flex-start;
      width: 100%;
      padding: 0;
    }

    &__name {
      font-size: var(--nds-typography-title-small-size);
      line-height: var(--nds-typography-title-small-line-height);
      letter-spacing: var(--nds-typography-title-small-letter-spacing);
    }
  }
}
```

---

## map-embed

**Description:** A map frame and a directions link. The written address stays on the page. The provider draws the map.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `variant` | string | false | `"interactive"` | `interactive`, `static`, `loading`, `unavailable` | false | Interactive embeds the provider’s map. Static shows an image that links to the directions. Loading and unavailable are set by the page. |
| `title` | string | true |  |  | false | Required. Names the place for the map frame, like “Map showing the Ministry, Abuja”. |
| `location` | string | true |  |  | false | Required. The address or coordinates. One marker only, centred on it. |
| `directionsHref` | string | true |  |  | false | Required. The “Get directions in Google Maps” link. |
| `mapSrc` | string | false |  |  | false | Provider map URL for the interactive iframe. |
| `imageSrc` | string | false |  |  | false | Map image for the static variant. The whole image links to the directions. |

#### Canonical HTML Template (`map-embed.html`)

```html
<!--
  NDS Map embed — canonical markup contract.
  The written address stays on the page. This frame only adds the provider map and a directions link.
  NDS styles the frame. The map, marker and zoom controls are drawn by the provider.
  Design (NDS Website):
  - https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-153222
  - Component: nds-map-embed (538:126566)
-->

<!-- @example interactive -->
<div class="nds-map-embed">
  <div class="nds-map-embed__frame">
    <iframe
      class="nds-map-embed__map"
      title="{{title}}"
      loading="lazy"
      tabindex="-1"
      referrerpolicy="no-referrer"
      src="{{mapSrc}}"
    ></iframe>
  </div>
  <p class="nds-map-embed__directions">
    <a
      class="nds-link nds-link--md nds-map-embed__directions-link"
      href="{{directionsHref}}"
      target="_blank"
      rel="noopener noreferrer"
    >
      Get directions in Google Maps
      <span class="nds-sr-only"> (opens in new tab)</span>
      <svg class="nds-map-embed__external" focusable="false" aria-hidden="true">
        <use href="#nds-icon-external-link"></use>
      </svg>
    </a>
  </p>
</div>

<!-- @example static -->
<div class="nds-map-embed">
  <a
    class="nds-map-embed__frame nds-map-embed__frame--link"
    href="{{directionsHref}}"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img class="nds-map-embed__image" src="{{imageSrc}}" alt="{{title}}" />
    <span class="nds-sr-only"> (opens in new tab)</span>
  </a>
  <p class="nds-map-embed__directions">
    <a
      class="nds-link nds-link--md nds-map-embed__directions-link"
      href="{{directionsHref}}"
      target="_blank"
      rel="noopener noreferrer"
    >
      Get directions in Google Maps
      <span class="nds-sr-only"> (opens in new tab)</span>
      <svg class="nds-map-embed__external" focusable="false" aria-hidden="true">
        <use href="#nds-icon-external-link"></use>
      </svg>
    </a>
  </p>
</div>

<!-- @example loading -->
<div class="nds-map-embed">
  <div class="nds-map-embed__frame nds-map-embed__frame--status" role="status">
    <p class="nds-map-embed__status-hint">Loading map…</p>
  </div>
</div>

<!-- @example unavailable -->
<div class="nds-map-embed">
  <div class="nds-map-embed__frame nds-map-embed__frame--status" role="status">
    <div class="nds-map-embed__status">
      <svg class="nds-map-embed__pin" focusable="false" aria-hidden="true">
        <use href="#nds-icon-map-pin"></use>
      </svg>
      <p class="nds-map-embed__status-title">The map could not be loaded</p>
      <p class="nds-map-embed__status-hint">Use the address and the directions link instead.</p>
    </div>
  </div>
  <p class="nds-map-embed__directions">
    <a
      class="nds-link nds-link--md nds-map-embed__directions-link"
      href="{{directionsHref}}"
      target="_blank"
      rel="noopener noreferrer"
    >
      Get directions in Google Maps
      <span class="nds-sr-only"> (opens in new tab)</span>
      <svg class="nds-map-embed__external" focusable="false" aria-hidden="true">
        <use href="#nds-icon-external-link"></use>
      </svg>
    </a>
  </p>
</div>
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html ()
```html
<div class="nds-map-embed">
  <div class="nds-map-embed__frame">
    <iframe class="nds-map-embed__map" title="Map showing the Ministry, Abuja" loading="lazy" tabindex="-1" referrerpolicy="no-referrer" srcdoc="&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;head&gt;&lt;style&gt;html,body{margin:0;height:100%;}img{display:block;width:100%;height:100%;object-fit:cover;}&lt;/style&gt;&lt;/head&gt;&lt;body&gt;&lt;img src=&quot;/images/office-location-map.png&quot; alt=&quot;&quot;&gt;&lt;/body&gt;&lt;/html&gt;" >
    </iframe>
  </div>
  <p class="nds-map-embed__directions">
    <a class="nds-link nds-link--md nds-map-embed__directions-link" href="https://www.google.com/maps/search/?api=1&amp;query=Federal%20Secretariat%20Abuja" target="_blank" rel="noopener noreferrer" >
      Get directions in Google Maps
      <span class="nds-sr-only">
        (opens in new tab)
      </span>
      <svg class="nds-map-embed__external" focusable="false" aria-hidden="true">
        <use href="#nds-icon-external-link">
        </use>
      </svg>
    </a>
  </p>
</div>
```

```scss
.nds-map-embed {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--nds-spacing-200);
  width: 100%;
  min-width: 0;
  margin: 0;

  &__frame {
    box-sizing: border-box;
    width: 100%;
    height: 15rem;
    overflow: hidden;
    border: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    border-radius: var(--nds-radius-100);
    background: var(--nds-color-surface-subtle);

    @media (min-width: 48rem) {
      height: 25rem;
    }
  }

  &__frame--link {
    display: block;
    color: inherit;
    text-decoration: none;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--nds-border-width-thick) solid var(--nds-color-border-focus);
      outline-offset: var(--nds-border-width-thin);
    }
  }

  &__frame--status {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--nds-spacing-200);
    background: var(--nds-color-surface-subtle);
  }

  &__map,
  &__image {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
    object-fit: cover;
  }

  &__status {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--nds-spacing-050);
    max-width: 18rem;
    margin: 0;
    text-align: center;
  }

  &__pin {
    width: var(--nds-spacing-300);
    height: var(--nds-spacing-300);
    margin-block-end: var(--nds-spacing-050);
    color: var(--nds-color-text-secondary);
  }

  &__status-title {
    margin: 0;
    font-size: var(--nds-typography-body-small-emphasized-size);
    font-weight: var(--nds-typography-body-small-emphasized-weight);
    line-height: var(--nds-typography-body-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__status-hint {
    margin: 0;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__directions {
    margin: 0;
  }

  &__directions-link {
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-100);
  }

  &__external {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
  }
}
```

#### Documentation Guidance & Accessibility

- [Patterns](/patterns/faq/)
- Office location

# Office location
 Shows where an office or service is: the written address first, with an optional map and a link to
directions.

 Updated 3 November 2026

#### Live example

 Office location
Reset

 [Get directions in Google Maps (opens in new tab)](https://www.google.com/maps/search/?api=1&query=Federal%20Secretariat%20Abuja)

 Controls
Reset

 | Property | Control | What it does |
| State | Interactive Select an option Interactive Static Loading Unavailable | Interactive, static, loading or unavailable |
| Map title | | Names the place, for screen readers |

 \n \n \n \n
\n \n \n Get directions in Google Maps\n \n (opens in new tab)\n \n \n \n

\n
","lang":"html"}]}]"> Office location

 Copy HTML

 ` Get directions in Google Maps (opens in new tab) `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 The written address is the real content. Add a map only when it helps people find the place, and always
link to directions. The map, its zoom buttons and its marker come from the map provider (Google Maps), so
NDS styles only the frame around it.

#### Use this pattern for

- A page about a place people visit: an office, a clinic, a test centre
- A page where the written address is also shown
- Giving people a direct link to directions
#### Don’t use a map for

- Replacing the written address
- Many locations (list the addresses instead)
- The footer (keep the footer to text)

#### States
 The map frame’s states. The map itself, with its zoom buttons and marker, is drawn by the provider.

 [Get directions in Google Maps (opens in new tab)](https://www.google.com/maps/search/?api=1&query=Federal%20Secretariat%20Abuja)

#### Interactive
 The provider’s map. People can pan and zoom with the provider’s own controls.

 [(opens in new tab)](https://www.google.com/maps/search/?api=1&query=Federal%20Secretariat%20Abuja)

 [Get directions in Google Maps (opens in new tab)](https://www.google.com/maps/search/?api=1&query=Federal%20Secretariat%20Abuja)

#### Static
 An image of the map. The whole image links to the directions.

 Loading map…

#### Loading
 While the map loads. No directions link yet.

 The map could not be loaded

 Use the address and the directions link instead.

 [Get directions in Google Maps (opens in new tab)](https://www.google.com/maps/search/?api=1&query=Federal%20Secretariat%20Abuja)

#### Unavailable
 The map failed, JavaScript is off or map cookies were declined. Points people to the address and link.

#### Specifications
 The properties of the map embed in this pattern. The same in HTML, WordPress and React.

 Office location properties | Property | Type | Possible values | Description |
| variant | string | interactive default static | Interactive embeds the provider’s map. Static shows an image that links to the directions. Loading and unavailable are set by the page. |
| title | string | any text | Required. Names the place for the map frame, like “Map showing the Ministry, Abuja”. |
| location | string | any text | Required. The address or coordinates. One marker only, centred on it. |
| directionsHref | string | any URL | Required. The “Get directions in Google Maps” link. |

In code, the map is the provider’s ` `, with a title that names the place and
`loading="lazy"`. NDS doesn’t restyle what is inside it. Tab must move past it without getting
 stuck. The directions link opens in a new tab and says so with a visually hidden “(opens in new tab)”.

#### Tokens
 Office location tokens and contrast | Part | Token | Contrast on the page |
| Map frame | border/default 1px · radius/100 · 400px tall on desktop, 240px on mobile | Border is decorative |
| Map, marker and zoom | Drawn by the map provider inside the frame. Not NDS tokens | — |
| Address | nds-contact-block: address, phone, email and opening hours, beside or under the map | 17.6:1 |
| Focus ring | border/focus on the directions link | 4.5:1 |
| Directions link | nds-link Md · icon/external-link (size/icon/sm) | 5.6:1 |
| Loading · unavailable | surface/subtle · surface/muted · text/primary and text/secondary · Body/small and Body/small-emphasized | 6.4:1 or more |
| Spacing | spacing/200 16px · spacing/100 8px (link gap) | — |

#### Use cases

#### Do

 Contact us

 Email

 [info@fmcide.gov.ng](mailto:info@fmcide.gov.ng)

 Phone

 [0800 123 4567](tel:+2348001234567)

 Offices

 Federal Capital Territory

 Federal Secretariat, Phase 1

 Shehu Shagari Way, Abuja

 Lagos

 Alausa Secretariat, Block 5

 Ikeja

 Kano

 Audu Bako Secretariat

 Kano

 Opening hours

 Monday to Friday, 8am to 4pm

 Closed on public holidays

 [Get directions in Google Maps (opens in new tab)](https://www.google.com/maps/search/?api=1&query=Federal%20Secretariat%20Abuja)

 Put the map next to the written address. nds-contact-map places them side by side.

#### Don’t

 [Get directions in Google Maps (opens in new tab)](https://www.google.com/maps/search/?api=1&query=Federal%20Secretariat%20Abuja)

 Don’t show a map without the written address. The address is the real content.

#### Layout
 How the address, map and link sit together.

 Beside or under the address
Use nds-contact-map: side by side on desktop, stacked on mobile with the map first.

 400px tall on desktop
240px on mobile. It fills the width of its column.

 Provider controls
Leave the map’s own zoom and marker as the provider draws them.

 One place per map
For several offices, list the addresses instead of showing a map.

 Not in the footer Keep the footer to text.

#### Copywriting
 How to write the map title, the link and the fallback text.

 Name the place Map title: “Map showing the Ministry, Abuja”.

 Address first The written address is the content. The map adds to it.

 Say where the link goes “Get directions in Google Maps”, not “Click here” or “View map”.

 Say it opens a new tab Add a visually hidden “(opens in new tab)”.

 When the map fails “The map could not be loaded.” Then point to the address and link.

 Plain words No technical errors or map jargon.

#### Examples
 Office location copywriting examples | Write | Don’t write | Why |
| Map showing the Ministry, Abuja | Map | Names the place. |
| Get directions in Google Maps | Click here | Says where it goes. |
| Get directions in Google Maps (opens in new tab) | Get directions | Warns about the new tab. |
| The map could not be loaded | Error loading resource | Plain words. |
| Use the address and the directions link | Try again later | Gives people a way forward. |

#### Accessibility
 The written address is the real content, so people who can’t use the map lose nothing.

 Keyboard interaction for Office location | Key | What it does |
| Tab | Moves past the map without getting stuck, then to the directions link. |
| Shift+Tab | Moves back. |
| Enter or Space | Enter on the directions link opens the directions in a new tab. |

-
 The map frame has a title that names the place (WCAG 4.1.2).
-
 Keyboard focus never gets stuck in the map (WCAG 2.1.2).
-
 The provider’s map controls can’t be restyled; the address and directions link work without them, so no one depends on the map (WCAG 2.5.8 is met by the link).
-
 The directions link says where it goes and that it opens in a new tab (WCAG 2.4.4).
-
 The written address is always on the page, so the map is never the only way to find the place (WCAG 1.1.1).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Website — Office location documentation](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-153222&m=dev) figma.com

---

