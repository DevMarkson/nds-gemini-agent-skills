# NDS PHP Components & Tokens Reference

Official PHP rendering patterns from `https://www.design.gov.ng/` component docs and `@nigerian-design-system/tokens/php`.

## 1. Using Design Tokens in PHP (Zero Node Required)

```php
$tokens = require __DIR__ . '/vendor/nigerian-design-system/tokens/dist/tokens.php';
// Or via node_modules/@nigerian-design-system/tokens/dist/tokens.php
$primary = $tokens['color.action.primary.default']; // '#007345'
```

## 2. `NDS\Components\*` Render Examples

> **Note:** On `design.gov.ng`, `DataTable` and `Header` PHP tabs currently output canonical raw HTML markup, while 24 components expose `NDS\Components\<Name>::render([...])`.

### `/components/accordion/`
```php
use NDS\Components\Accordion;

echo Accordion::render([
  'title' => 'How do I register a business?',
  'content' => 'Register with the Corporate Affairs Commission online. It takes about 3 days.',
  'open' => true,
]);
```

### `/components/alert/`
```php
use NDS\Components\Alert;

echo Alert::render([
  'status' => 'error',
  'title' => 'There is a problem',
  'message' => 'The selected file must be smaller than 5MB',
]);
```

### `/components/badge/`
```php
use NDS\Components\Badge;

echo Badge::render([
  'label' => 'Approved',
  'variant' => 'success',
]);
```

### `/components/banner/`
```php
use NDS\Components\Banner;

echo Banner::render([
  'type' => 'site-wide',
  'message' => 'Online services unavailable Saturday 8 November, 10pm to 2am.',
  'linkText' => 'Read the notice',
  'linkHref' => '/notice',
]);
```

### `/components/breadcrumb/`
```php
use NDS\Components\Breadcrumb;

echo Breadcrumb::render([
  'items' => [
    ['text' => 'Home', 'href' => '/'],
    ['text' => 'Services', 'href' => '/services'],
    ['text' => 'Births and deaths', 'href' => '/services/births-and-deaths'],
  ],
  'current' => 'Request a copy of a birth certificate',
]);
```

### `/components/button/`
```php
// Import the component
use NDS\Components\Button;

// Use it
echo Button::render([
    'variant' => 'primary',
    'size' => 'md',
    'label' => 'Start your application',
    'icon' => 'arrow-right',
]);
```

### `/components/card/`
```php
use NDS\Components\Card;

echo Card::render([
  'href' => '/news/national-postcode-system',
  'caption' => '1 Oct 2026',
  'title' => 'Nigeria launches its national digital postcode system',
  'body' => 'Every addressable building gets an 11-character code.',
  'image' => ['src' => '/images/news/postcode.jpg', 'alt' => ''],
]);
```

### `/components/checkbox/`
```php
use NDS\Components\Checkbox;

echo Checkbox::render([
  'label' => 'Email',
  'name' => 'contact',
  'value' => 'email',
]);
```

### `/components/contact-block/`
```php
use NDS\Components\ContactBlock;

echo ContactBlock::render([
  'heading' => 'Contact us',
]);
```

### `/components/data-table/`
```php
<?php echo '<div class="nds-data-table nds-data-table--sortable">
  <p class="nds-data-table__caption" id="data-table-demo-caption">
    Passport applications by office, September (example data)
  </p>
  <div class="nds-data-table__scroll" role="region" aria-labelledby="data-table-demo-caption" tabindex="0">
    <table class="nds-data-table__table">
      <caption class="nds-sr-only">
        Passport applications by office, September (example data)
      </caption>
      <colgroup>
        <col class="nds-data-table__col-office" />
        <col class="nds-data-table__col-state" />
        <col class="nds-data-table__col-applications" />
        <col class="nds-data-table__col-approved" />
        <col class="nds-data-table__col-average-wait" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" class="nds-data-table__col--text nds-data-table__col--lead">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Office
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--text">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                State
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric" aria-sort="descending">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Applications
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--sorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-desc">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Approved
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Average wait (days)
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">
            Ikoyi
          </th>
          <td>
            Lagos
          </td>
          <td class="nds-data-table__cell--numeric">
            1,284
          </td>
          <td class="nds-data-table__cell--numeric">
            1,190
          </td>
          <td class="nds-data-table__cell--numeric">
            9
          </td>
        </tr>
        <tr>
          <th scope="row">
            Garki
          </th>
          <td>
            FCT
          </td>
          <td class="nds-data-table__cell--numeric">
            1,102
          </td>
          <td class="nds-data-table__cell--numeric">
            1,047
          </td>
          <td class="nds-data-table__cell--numeric">
            7
          </td>
        </tr>
        <tr>
          <th scope="row">
            Port Harcourt
          </th>
          <td>
            Rivers
          </td>
          <td class="nds-data-table__cell--numeric">
            876
          </td>
          <td class="nds-data-table__cell--numeric">
            812
          </td>
          <td class="nds-data-table__cell--numeric">
            11
          </td>
        </tr>
        <tr>
          <th scope="row">
            Kano
          </th>
          <td>
            Kano
          </td>
          <td class="nds-data-table__cell--numeric">
            743
          </td>
          <td class="nds-data-table__cell--numeric">
            701
          </td>
          <td class="nds-data-table__cell--numeric">
            8
          </td>
        </tr>
        <tr>
          <th scope="row">
            Enugu
          </th>
          <td>
            Enugu
          </td>
          <td class="nds-data-table__cell--numeric">
            512
          </td>
          <td class="nds-data-table__cell--numeric">
            488
          </td>
          <td class="nds-data-table__cell--numeric">
            6
          </td>
        </tr>
        <tr>
          <th scope="row">
            Ibadan
          </th>
          <td>
            Oyo
          </td>
          <td class="nds-data-table__cell--numeric">
            498
          </td>
          <td class="nds-data-table__cell--numeric">
            455
          </td>
          <td class="nds-data-table__cell--numeric">
            10
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="nds-sr-only" id="data-table-sort-status" aria-live="polite" aria-atomic="true">
    Sorted by Applications, descending
  </p>
</div>'; ?>
```

### `/components/date-input/`
```php
use NDS\Components\DateInput;

echo DateInput::render([
  'legend' => 'Date of birth',
  'type' => 'typed',
  'hint' => 'For example, 27 3 2007',
  'required' => true,
]);
```

### `/components/error-summary/`
```php
use NDS\Components\ErrorSummary;

echo ErrorSummary::render([
  'title' => 'There is a problem',
  'errors' => [
    [
      'href' => '#first-name',
      'text' => 'Enter your first name',
    ],
    [
      'href' => '#last-name',
      'text' => 'Enter your last name',
    ],
  ],
]);
```

### `/components/file-upload/`
```php
use NDS\Components\FileUpload;

echo FileUpload::render([
  'label' => 'Upload your ID document',
  'accept' => '.pdf,.jpg,.jpeg,.png',
  'hint' => 'PDF, JPG or PNG. Maximum 5MB.',
  'required' => true,
]);
```

### `/components/footer/`
```php
use NDS\Components\Footer;

echo Footer::render([
  'organisation' => ['name' => 'Communications, Innovation and Digital Economy', 'href' => '/', 'logoSrc' => '/images/coat-of-arms.png', 'prefix' => 'Federal Ministry of'],
  'groups' => [
    [
      'heading' => 'Services',
      'links' => [
        ['text' => 'Passports', 'href' => '/services/passports'],
        ['text' => 'Visas and permits', 'href' => '/services/visas'],
        ['text' => 'Citizenship', 'href' => '/services/citizenship'],
        ['text' => 'Births and deaths', 'href' => '/services/births-and-deaths'],
        ['text' => 'Fees and payments', 'href' => '/services/fees'],
      ],
    ],
    [
      'heading' => 'About us',
      'links' => [
        ['text' => 'Who we are', 'href' => '/about'],
        ['text' => 'Our mandate', 'href' => '/about/mandate'],
        ['text' => 'Leadership', 'href' => '/about/leadership'],
        ['text' => 'Agencies', 'href' => '/about/agencies'],
        ['text' => 'Careers', 'href' => '/careers'],
      ],
    ],
    [
      'heading' => 'News and media',
      'links' => [
        ['text' => 'Press releases', 'href' => '/news/press-releases'],
        ['text' => 'Speeches', 'href' => '/news/speeches'],
        ['text' => 'Events', 'href' => '/news/events'],
        ['text' => 'Publications', 'href' => '/publications'],
        ['text' => 'Photo gallery', 'href' => '/news/photos'],
      ],
    ]
  ],
  'contact' => [
    'email' => 'info@fmcide.gov.ng',
    'phone' => ['display' => '0800 123 4567', 'tel' => '+2348001234567'],
    'address' => ['region' => 'Federal Capital Territory', 'lines' => [
        'Federal Secretariat, Phase 1',
        'Shehu Shagari Way, Abuja',
      ]],
  ],
  'social' => [
    ['name' => 'Facebook', 'href' => 'https://www.facebook.com/'],
    ['name' => 'X', 'href' => 'https://x.com/'],
    ['name' => 'Instagram', 'href' => 'https://www.instagram.com/'],
    ['name' => 'LinkedIn', 'href' => 'https://www.linkedin.com/'],
    ['name' => 'YouTube', 'href' => 'https://www.youtube.com/']
  ],
  'legal' => [ ['text' => 'Privacy policy', 'href' => '/privacy'], ['text' => 'Cookie settings', 'cookieSettings' => true], ['text' => 'Accessibility statement', 'href' => '/accessibility'], ['text' => 'Terms of use', 'href' => '/terms'] ],
  'copyright' => '© 2026 Federal Ministry of Communications, Innovation and Digital Economy',
]);
```

### `/components/form-field/`
```php
// Import the component
use NDS\Components\TextInput;
// Use it
echo TextInput::render([
    'label' => 'First name',
    'hint' => 'As it appears on your ID',
    'required' => true,
]);
```

### `/components/header/`
```php
<header class="nds-header nds-header--desktop" role="banner">
  <div class="nds-header__inner">
    <div class="nds-header__identity-row">
      <a class="nds-lockup nds-lockup--ministry nds-lockup--desktop" href="/" aria-label="Federal Ministry of Communications, Innovation and Digital Economy, home">
        <img class="nds-lockup__coat-of-arms" src="/images/coat-of-arms.png" width="66" height="56" alt="">
        <span class="nds-lockup__divider" aria-hidden="true">
        </span>
        <span class="nds-lockup__text">
          <span class="nds-lockup__prefix">
            Federal Ministry of
          </span>
          <span class="nds-lockup__name">
            Communications, Innovation and Digital Economy
          </span>
        </span>
      </a>
      <div class="nds-header__search">
        <form class="nds-text-input nds-text-input--search" role="search" action="/search" method="get">
          <label class="nds-text-input__label nds-sr-only" for="header-site-search">
            Search website
          </label>
          <div class="nds-text-input__control-wrap">
            <input class="nds-text-input__control" type="search" id="header-site-search" name="q" placeholder="Search website" />
            <button type="submit" class="nds-text-input__search-action" aria-label="Search">
              <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
                <use href="#nds-icon-search">
                </use>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
    <div class="nds-header__divider" aria-hidden="true">
    </div>
    <div class="nds-header__nav-row">
      <nav class="nds-primary-nav" aria-label="Main">
        <ul class="nds-primary-nav__list nds-primary-nav__list--desktop">
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link nds-primary-nav__link--current" href="/" aria-current="page">
              Home
            </a>
          </li>
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link" href="/services">
              Services
            </a>
          </li>
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link" href="/contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <a class="nds-button nds-button--special nds-button--sm" href="https://reportgov.ng/">
        ReportGov
      </a>
    </div>
    <div class="nds-header__divider" aria-hidden="true">
    </div>
  </div>
  <div class="nds-header__brand-rule" aria-hidden="true">
  </div>
</header>
```

### `/components/link/`
```php
// Import the component
use NDS\Components\Link;

// Use it
echo Link::render([
    'href' => '/applications/status',
    'size' => 'md',
    'label' => 'Check your application status',
]);
```

### `/components/pagination/`
```php
use NDS\Components\Pagination;

echo Pagination::render([
  'currentPage' => 7,
  'totalPages' => 20,
  'hrefTemplate' => '?page={n}',
]);
```

### `/components/radio/`
```php
use NDS\Components\Radio;

echo Radio::render([
  'label' => 'Yes',
  'name' => 'name-change',
  'value' => 'yes',
]);
```

### `/components/select/`
```php
// Import the component
use NDS\Components\Select;
// Use it
echo Select::render([
    'label' => 'State',
    'hint' => 'Where you live, so we can send your message to the right office.',
    'required' => true,
]);
```

### `/components/tabs/`
```php
use NDS\Components\Tabs;

echo Tabs::render([
  'label' => 'Passport application',
  'tabs' => [
    ['label' => 'Overview', 'content' => '<p>Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.</p>'],
    ['label' => 'Who can apply', 'content' => '<p>Any Nigerian citizen can apply. A parent or guardian applies for children under 18.</p>'],
    ['label' => 'What you need', 'content' => '<p>Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.</p>'],
    ['label' => 'Fees', 'content' => '<p>The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.</p>'],
  ],
]);
```

### `/components/text-input/`
```php
// Import the component
use NDS\Components\TextInput;
// Use it
echo TextInput::render([
    'label' => 'First name',
    'hint' => 'As it appears on your ID',
    'required' => true,
]);
```

### `/components/textarea/`
```php
// Import the component
use NDS\Components\Textarea;
// Use it
echo Textarea::render([
    'label' => 'Your message',
    'hint' => 'Don\'t include your NIN, BVN or bank details',
    'value' => 'I\'d like to know the opening hours of the Ikeja office.',
    'required' => true,
]);
```

### `/components/toast/`
```php
use NDS\Components\Toast;

echo Toast::render([
  'state' => 'success',
  'title' => 'Changes saved',
  'message' => 'Your profile details have been updated.',
]);
```

### `/components/toggle/`
```php
use NDS\Components\Toggle;

echo Toggle::render([
  'label' => 'Email updates',
]);
```

### `/components/video-embed/`
```php
use NDS\Components\VideoEmbed;

echo VideoEmbed::render([
  'title' => 'How to register a business name',
  'description' => 'A walk-through of the online steps, from creating an account to paying the fee.',
]);
```

