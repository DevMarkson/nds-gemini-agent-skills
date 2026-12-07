# NDS WordPress Blocks & Attributes Reference (`nds-theme` & `nds-blocks` v0.1.0)

NDS WordPress splits blocks across two namespaces:
- **`nds/*` (22 blocks in `nds-blocks` plugin)**: Core UI components rendering canonical `nds-*` HTML contracts.
- **`nds-wp/*` (23 blocks in `nds` theme)**: Theme section, editorial, and layout blocks.

## Plugin Blocks (`nds-blocks`) (22 blocks)

### `nds/accordion` — Accordion
A list of headers that each open and close a panel of related content.

- Category: `nds` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `headingLevel` | `number` | `3` |  |
| `instanceId` | `string` | `""` |  |
| `items` | `array` | `[{"title":"How do I register a business?","content":"Register with the Corporate Affairs Commission online. It takes about 3 days."}]` |  |

### `nds/alert` — Alert
Shows a message about the page or form people are on.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `status` | `string` | `"info"` | `info`, `success`, `warning`, `error` |
| `layout` | `string` | `"default"` | `default`, `compact` |
| `title` | `string` | `""` |  |
| `message` | `string` | `"This is an alert message."` |  |
| `reference` | `string` | `""` |  |
| `problems` | `array` | `[]` |  |
| `linkText` | `string` | `""` |  |
| `linkUrl` | `string` | `""` |  |

### `nds/badge` — Badge
A compact label for status, category, or count. Dismissible badges remove a filter.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `"Approved"` |  |
| `type` | `string` | `"standard"` | `standard`, `dismissible`, `numeric` |
| `variant` | `string` | `"neutral"` | `neutral`, `info`, `success`, `warning`, `error` |
| `icon` | `boolean` | `false` |  |
| `removeLabel` | `string` | `""` |  |
| `countLabel` | `string` | `""` |  |

### `nds/banner` — Banner
A full-width bar at the top of the page for site-wide announcements or to mark an official government site.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `type` | `string` | `"site-wide"` | `site-wide`, `official` |
| `short` | `boolean` | `false` |  |
| `message` | `string` | `"Online services unavailable Saturday 8 November, 10pm to 2am."` |  |
| `linkText` | `string` | `"Read the notice"` |  |
| `linkHref` | `string` | `"/notice"` |  |
| `knowText` | `string` | `"How you know"` |  |
| `knowHref` | `string` | `"/how-you-know"` |  |
| `showContact` | `boolean` | `false` |  |
| `phoneText` | `string` | `""` |  |
| `phoneHref` | `string` | `""` |  |
| `emailText` | `string` | `""` |  |
| `emailHref` | `string` | `""` |  |

### `nds/breadcrumb` — Breadcrumb
Shows where a page sits in the site, so people can go back up a level.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `items` | `array` | `[{"label":"Home","href":"/"},{"label":"Services","href":"/services"},{"label":"Births and deaths","href":"/services/births-and-deaths"}]` |  |
| `current` | `string` | `"Request a copy of a birth certificate"` |  |
| `collapse` | `string` | `"auto"` | `auto`, `never` |
| `mobile` | `string` | `"parent"` | `parent`, `trail` |

### `nds/button` — Button
Button for actions; anchor variant for navigation.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `variant` | `string` | `"primary"` | `primary`, `secondary`, `tertiary`, `outline`, `special` |
| `size` | `string` | `"md"` | `sm`, `md` |
| `icon` | `string` | `"none"` | `none`, `with-icon`, `icon-only` |
| `iconName` | `string` | `"arrow-right"` |  |
| `label` | `string` | `"Button"` |  |
| `url` | `string` | `""` |  |
| `opensInNewTab` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `fullWidth` | `boolean` | `false` |  |
| `buttonType` | `string` | `"button"` | `button`, `submit`, `reset` |

### `nds/card` — Card
Presents one self-contained item, such as a news story, a service or a report, with a short summary.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `interaction` | `string` | `"clickable"` | `clickable`, `static` |
| `direction` | `string` | `"vertical"` | `vertical`, `horizontal` |
| `size` | `string` | `"small"` | `small`, `large` |
| `padding` | `string` | `"padded"` | `padded`, `full-bleed` |
| `href` | `string` | `"/news/national-postcode-system"` |  |
| `title` | `string` | `"Nigeria launches its national digital postcode system"` |  |
| `body` | `string` | `"Every addressable building gets an 11-character code."` |  |
| `caption` | `string` | `"1 Oct 2026"` |  |
| `headingLevel` | `number` | `3` |  |
| `showImage` | `boolean` | `true` |  |
| `imageId` | `number` | `0` |  |
| `imageSrc` | `string` | `"/images/news/postcode.jpg"` |  |
| `imageAlt` | `string` | `""` |  |
| `imageRatio` | `string` | `"4:3"` | `1:1`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9` |
| `actions` | `array` | `[{"kind":"button","label":"Read the notice","href":""}]` |  |

### `nds/combo-box` — Combo box
Text field with a filterable list for a long catalogue, such as local government areas.

- Category: `nds` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `"Local government area"` |  |
| `inputId` | `string` | `"nds-combo-box"` |  |
| `name` | `string` | `"lga"` |  |
| `options` | `array` | `[{"value":"ikeja","label":"Ikeja"},{"value":"ikorodu","label":"Ikorodu"},{"value":"garki","label":"Garki"}]` |  |
| `value` | `string` | `""` |  |
| `hint` | `string` | `"Start typing, then choose from the list"` |  |
| `errorMessage` | `string` | `"Select an option from the list"` |  |
| `disabled` | `boolean` | `false` |  |
| `required` | `boolean` | `true` |  |
| `optional` | `boolean` | `false` |  |

### `nds/contact-block` — Contact block
The organisation’s email, phone, address and opening hours.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `heading` | `string` | `"Contact us"` |  |
| `type` | `string` | `"full"` | `full`, `compact` |
| `items` | `array` | `[{"icon":"mail","label":"Email","values":[{"text":"info@fmic.gov.ng","href":"mailto:info@fmic.gov.ng"}]},{"icon":"phone","label":"Phone","values":[{"text":"0800 123 4567","href":"tel:+2348001234567"}]},{"icon":"map-pin","label":"Offices","entries":[{"region":"Federal Capital Territory","lines":"Federal Secretariat, Phase 1\nShehu Shagari Way, Abuja"}]},{"icon":"clock","label":"Opening hours","text":"Monday to Friday, 8am to 4pm\nClosed on public holidays"}]` |  |

### `nds/cookie` — Cookie banner
Asks people to accept or reject non-essential cookies before anything is stored.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"We use cookies to improve this website"` |  |
| `messageLead` | `string` | `"We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our "` |  |
| `privacyHref` | `string` | `"/privacy"` |  |
| `privacyLinkText` | `string` | `"Privacy Policy"` |  |
| `messageTail` | `string` | `"."` |  |
| `acceptLabel` | `string` | `"Accept"` |  |
| `rejectLabel` | `string` | `"Reject"` |  |

### `nds/data-table` — Data table
Rows and columns of data that people read and compare, such as fees or office figures.

- Category: `nds` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `caption` | `string` | `"Passport applications by office, September (example data)"` |  |
| `variant` | `string` | `"default"` | `default`, `sortable` |
| `sortBy` | `string` | `""` |  |
| `columns` | `array` | `[{"label":"Office","numeric":false},{"label":"State","numeric":false},{"label":"Applications","numeric":true},{"label":"Approved","numeric":true},{"label":"Average wait (days)","numeric":true}]` |  |
| `rows` | `array` | `[{"cells":["Ikoyi","Lagos","1,284","1,190","9"]},{"cells":["Garki","FCT","1,102","1,047","7"]},{"cells":["Port Harcourt","Rivers","876","812","11"]}]` |  |

### `nds/form` — Form
A form around the fields placed inside it. A button whose type is Submit sends the form.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `method` | `string` | `"post"` | `post`, `get` |
| `action` | `string` | `""` |  |

### `nds/key-figures` — Key figures
A row of numbers with short labels. The page section owns the heading, padding and background.

- Category: `nds` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `align` | `string` | `"center"` | `center`, `left` |
| `divider` | `boolean` | `true` |  |
| `source` | `string` | `"Source: 3MTT programme website, November 2026."` |  |
| `countUp` | `boolean` | `true` |  |
| `items` | `array` | `[{"value":"30,000","label":"fellows trained in phase 1, from December 2023","fullValue":""},{"value":"270,000","label":"places in phase 2, across three cohorts","fullValue":""},{"value":"36 + FCT","label":"states where training runs","fullValue":"36 states plus the FCT"}]` |  |

### `nds/link` — Link
Text link for navigation within or between pages.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `size` | `string` | `"md"` | `sm`, `md`, `lg` |
| `label` | `string` | `"Check your application status"` |  |
| `href` | `string` | `"/applications/status"` |  |
| `standalone` | `boolean` | `false` |  |

### `nds/select` — Select
Single-choice dropdown with label and optional hint.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `"State"` |  |
| `labelId` | `string` | `""` |  |
| `selectId` | `string` | `"nds-select-field"` |  |
| `name` | `string` | `"state"` |  |
| `placeholder` | `string` | `"Select a state"` |  |
| `options` | `array` | `[{"value":"lagos","label":"Lagos"},{"value":"abuja","label":"Federal Capital Territory"}]` |  |
| `value` | `string` | `""` |  |
| `hint` | `string` | `""` |  |
| `disabled` | `boolean` | `false` |  |
| `required` | `boolean` | `false` |  |
| `optional` | `boolean` | `false` |  |

### `nds/site-footer` — Site footer
Site footer from NDS Footer settings.

- Category: `nds` | Has frontend `view.js`: `false`

_No declared block.json attributes (uses innerBlocks or global theme settings)._

### `nds/site-header` — Site header
Site header from NDS Header settings.

- Category: `nds` | Has frontend `view.js`: `false`

_No declared block.json attributes (uses innerBlocks or global theme settings)._

### `nds/stepper` — Stepper
Shows the steps in a process. Leave the current step empty for a numbered explainer.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `layout` | `string` | `"stacked"` | `inline`, `stacked`, `vertical`, `compact` |
| `label` | `string` | `"How it works"` |  |
| `currentStep` | `number` | `0` |  |
| `error` | `boolean` | `false` |  |
| `steps` | `array` | `[{"label":"Check the name","description":"Search the register to see if the name is free."},{"label":"Fill in the form","description":"Add owners, directors and your address."},{"label":"Pay the fee","description":"Pay online with a card or bank transfer."},{"label":"Get your certificate","description":"Download it as soon as it’s approved."}]` |  |

### `nds/tabs` — Tabs
Splits related content on one page into two to five panels that people switch between.

- Category: `nds` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `"Passport application"` |  |
| `headingLevel` | `number` | `2` |  |
| `selected` | `number` | `0` |  |
| `activation` | `string` | `"automatic"` | `automatic`, `manual` |
| `instanceId` | `string` | `""` |  |
| `tabs` | `array` | `[{"label":"Overview","content":"Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken."},{"label":"Who can apply","content":"Any Nigerian citizen can apply. A parent or guardian applies for children under 18."},{"label":"What you need","content":"Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing."}]` |  |

### `nds/text-input` — Text input
Single-line text field with label, optional hint, and error message.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `fieldType` | `string` | `"text"` | `text`, `phone`, `search` |
| `label` | `string` | `"Email address"` |  |
| `inputId` | `string` | `"nds-text-input-field"` |  |
| `name` | `string` | `"email"` |  |
| `value` | `string` | `""` |  |
| `placeholder` | `string` | `""` |  |
| `hint` | `string` | `""` |  |
| `error` | `string` | `""` |  |
| `disabled` | `boolean` | `false` |  |
| `required` | `boolean` | `false` |  |
| `optional` | `boolean` | `false` |  |
| `autocomplete` | `string` | `""` |  |
| `type` | `string` | `"text"` | `text`, `email`, `tel`, `password`, `number`, `search`, `url` |

### `nds/textarea` — Textarea
Multi-line text field with a label, optional hint, and error message.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `"Your message"` |  |
| `textareaId` | `string` | `"nds-textarea-field"` |  |
| `name` | `string` | `"message"` |  |
| `value` | `string` | `""` |  |
| `hint` | `string` | `""` |  |
| `error` | `string` | `""` |  |
| `rows` | `number` | `5` |  |
| `maxLength` | `number` | `0` |  |
| `disabled` | `boolean` | `false` |  |
| `required` | `boolean` | `false` |  |
| `optional` | `boolean` | `false` |  |

### `nds/toast` — Toast
A short, temporary message that confirms an action or reports a change.

- Category: `nds` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `state` | `string` | `"info"` | `info`, `success`, `warning`, `error` |
| `title` | `string` | `"Service update"` |  |
| `message` | `string` | `"Online renewals will be unavailable on Saturday."` |  |

## Theme Blocks (`nds` theme) (23 blocks)

### `nds-wp/accordion` — Questions
Questions that open and close.

- Category: `theme` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `headingLevel` | `number` | `3` |  |
| `instanceId` | `string` | `""` |  |
| `items` | `array` | `[{"title":"What does the ministry do?","content":"The ministry uses digital technology to grow Nigeria’s economy."}]` |  |

### `nds-wp/community-finder` — Community finder
Type a local government area to see the learning communities there.

- Category: `theme` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `selectLabel` | `string` | `""` |  |
| `hint` | `string` | `""` |  |
| `buttonLabel` | `string` | `""` |  |
| `emptyMessage` | `string` | `""` |  |
| `subtle` | `boolean` | `true` |  |
| `headingSize` | `string` | `""` | ``, `medium` |
| `selected` | `string` | `""` |  |
| `communities` | `array` | `[]` |  |

### `nds-wp/data-table` — Data table
A caption and a table. Add rows from the sidebar.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `caption` | `string` | `""` |  |
| `columns` | `array` | `[]` |  |
| `rows` | `array` | `[]` |  |

### `nds-wp/editorial-cards` — Cards
A heading and a grid of cards. A card caption, a card link or a whole-card link, a card border, a large layout, groups of cards under their own headings, a lead, a section link, a button and the subtle background are optional.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `linkLabel` | `string` | `""` |  |
| `linkUrl` | `string` | `""` |  |
| `subtle` | `boolean` | `false` |  |
| `showCardLink` | `boolean` | `false` |  |
| `bordered` | `boolean` | — |  |
| `large` | `boolean` | `false` |  |
| `columns` | `number` | — |  |
| `note` | `string` | `""` |  |
| `buttonLabel` | `string` | `""` |  |
| `buttonUrl` | `string` | `""` |  |
| `cards` | `array` | `[]` |  |
| `groups` | `array` | `[]` |  |
| `alertTitle` | `string` | `""` |  |
| `alertBody` | `string` | `""` |  |
| `headingSize` | `string` | `""` | ``, `medium` |
| `stack` | `string` | `""` | ``, `close`, `tight` |
| `pad` | `string` | `""` | ``, `roomy`, `both` |
| `even` | `boolean` | `false` |  |
| `textColumns` | `boolean` | `false` |  |

### `nds-wp/editorial-gallery` — In pictures
Photo slider. Add photos from the sidebar. Arrows show when there is more than one photo.

- Category: `theme` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `heading` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `title` | `string` | `"3MTT fellows in training"` |  |
| `programme` | `string` | `"3MTT programme"` |  |
| `photos` | `array` | `[]` |  |

### `nds-wp/editorial-hero` — Hero
Lead story and related stories from published posts. The large card uses a featured or sticky post, otherwise the latest post.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `storyCount` | `number` | `4` |  |

### `nds-wp/image-hero` — Image hero
A full-width background photo behind an overline, the page heading, a lead and up to two buttons.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `imageId` | `number` | `0` |  |
| `imageUrl` | `string` | `""` |  |
| `overline` | `string` | `""` |  |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `primaryLabel` | `string` | `""` |  |
| `primaryUrl` | `string` | `""` |  |
| `secondaryLabel` | `string` | `""` |  |
| `secondaryUrl` | `string` | `""` |  |

### `nds-wp/key-figures` — Key figures
A heading, a row of key figures and where they come from.

- Category: `theme` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `source` | `string` | `""` |  |
| `subtle` | `boolean` | `true` |  |
| `divider` | `boolean` | `true` |  |
| `countUp` | `boolean` | `true` |  |
| `headingSize` | `string` | `""` | ``, `medium` |
| `figures` | `array` | `[]` |  |

### `nds-wp/latest-posts` — Latest posts
Published posts as cards. The sidebar sets the grid or list, wrapping, pagination and how every card looks.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `"Latest posts"` |  |
| `lead` | `string` | `""` |  |
| `linkLabel` | `string` | `"All posts"` |  |
| `linkUrl` | `string` | `""` |  |
| `subtle` | `boolean` | `false` |  |
| `postsPerPage` | `number` | `3` |  |
| `layout` | `string` | `"grid"` | `grid`, `list` |
| `columns` | `number` | `3` |  |
| `wrap` | `boolean` | `true` |  |
| `pagination` | `boolean` | `false` |  |
| `paginationType` | `string` | `"numbered"` | `numbered`, `prev-next` |
| `queryId` | `number` | `0` |  |
| `interaction` | `string` | `"clickable"` | `clickable`, `static` |
| `direction` | `string` | `"vertical"` | `vertical`, `horizontal` |
| `size` | `string` | `"small"` | `small`, `large` |
| `padding` | `string` | `"padded"` | `padded`, `full-bleed` |
| `showImage` | `boolean` | `true` |  |
| `imageRatio` | `string` | `"4:3"` | `1:1`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9` |
| `headingLevel` | `number` | `3` |  |
| `showDate` | `boolean` | `true` |  |
| `showExcerpt` | `boolean` | `true` |  |
| `actionKind` | `string` | `"link"` | `link`, `button` |
| `actionLabel` | `string` | `"Read the post"` |  |

### `nds-wp/leadership` — Leadership
People and a link to everyone. Cards stay four in a row. Add a photo from the sidebar.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `buttonLabel` | `string` | `""` |  |
| `buttonUrl` | `string` | `""` |  |
| `subtle` | `boolean` | `false` |  |
| `people` | `array` | `[]` |  |

### `nds-wp/logos` — Logos
An optional heading and lead over a grid of logo boxes, or over named groups of logos. Set the boxes on a line, one or two lines, and the space between them. Groups replace the boxes.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `headingAlign` | `string` | `"left"` | `left`, `center` |
| `boxes` | `number` | `5` |  |
| `lines` | `number` | `1` |  |
| `gap` | `string` | `"medium"` | `small`, `medium`, `large` |
| `subtle` | `boolean` | `false` |  |
| `pad` | `string` | `""` | ``, `section` |
| `logos` | `array` | `[]` |  |
| `groups` | `array` | `[]` |  |

### `nds-wp/page-header` — Page header
Breadcrumb, an optional badge, page title, a short summary and an optional wide image. The title is the page's only top-level heading.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `showBreadcrumbs` | `boolean` | `true` |  |
| `title` | `string` | `""` |  |
| `summary` | `string` | `""` |  |
| `items` | `array` | `[]` |  |
| `badge` | `string` | `""` |  |
| `imageId` | `number` | `0` |  |
| `imageUrl` | `string` | `""` |  |
| `imageAlt` | `string` | `""` |  |

### `nds-wp/profile-photo` — Profile photo
A circular portrait. A placeholder shows until a photo is added. Hide it from the sidebar.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `showPhoto` | `boolean` | `true` |  |
| `id` | `number` | `0` |  |

### `nds-wp/search-hero` — Search hero
A centred home hero: an overline, the page heading, a lead, a site search and popular links.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `overline` | `string` | `""` |  |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `showSearch` | `boolean` | `true` |  |
| `searchLabel` | `string` | `""` |  |
| `placeholder` | `string` | `""` |  |
| `linksLabel` | `string` | `""` |  |
| `links` | `array` | `[]` |  |

### `nds-wp/select` — Select
A single-choice dropdown. Nothing is selected.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `""` |  |
| `selectId` | `string` | `""` |  |
| `name` | `string` | `""` |  |
| `placeholder` | `string` | `""` |  |
| `options` | `array` | `[]` |  |
| `required` | `boolean` | `false` |  |
| `optional` | `boolean` | `false` |  |

### `nds-wp/site-footer` — Site footer
The site footer from NDS settings.

- Category: `theme` | Has frontend `view.js`: `false`

_No declared block.json attributes (uses innerBlocks or global theme settings)._

### `nds-wp/site-header` — Site header
The site header from NDS settings.

- Category: `theme` | Has frontend `view.js`: `false`

_No declared block.json attributes (uses innerBlocks or global theme settings)._

### `nds-wp/steps` — Steps
A heading, numbered steps with a short description each, and an optional button.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `subtle` | `boolean` | `false` |  |
| `headingSize` | `string` | `""` | ``, `medium` |
| `buttonLabel` | `string` | `""` |  |
| `buttonUrl` | `string` | `""` |  |
| `steps` | `array` | `[]` |  |

### `nds-wp/tab` — Tab
One tab. Its label names the tab, and its blocks fill the panel.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `""` |  |

### `nds-wp/tabs` — Tabs
A heading and tabs. Each tab is a panel of ordinary blocks. Without the script every panel shows in order.

- Category: `theme` | Has frontend `view.js`: `true`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `lead` | `string` | `""` |  |
| `label` | `string` | `""` |  |
| `subtle` | `boolean` | `false` |  |
| `headingSize` | `string` | `""` | ``, `medium` |
| `pad` | `string` | `""` | ``, `roomy` |
| `headingLevel` | `number` | `3` |  |

### `nds-wp/text-input` — Text input
A single-line field. Leave the value empty.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `fieldType` | `string` | `"text"` | `text`, `email`, `phone` |
| `label` | `string` | `""` |  |
| `inputId` | `string` | `""` |  |
| `name` | `string` | `""` |  |
| `autocomplete` | `string` | `""` |  |
| `required` | `boolean` | `false` |  |
| `optional` | `boolean` | `false` |  |

### `nds-wp/textarea` — Textarea
A multi-line field. Leave the value empty.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `label` | `string` | `""` |  |
| `textareaId` | `string` | `""` |  |
| `name` | `string` | `""` |  |
| `hint` | `string` | `""` |  |
| `rows` | `number` | `5` |  |
| `required` | `boolean` | `false` |  |
| `optional` | `boolean` | `false` |  |

### `nds-wp/updates` — Updates
A heading, a subtitle and a list of dated notices. Add or remove a notice from the sidebar.

- Category: `theme` | Has frontend `view.js`: `false`

| Attribute | Type | Default | Enum / Notes |
| --- | --- | --- | --- |
| `title` | `string` | `""` |  |
| `subtitle` | `string` | `""` |  |
| `linkLabel` | `string` | `""` |  |
| `linkUrl` | `string` | `""` |  |
| `items` | `array` | `[]` |  |

## Docs WordPress Block Comment Snippets

### `/components/accordion/`
```html
<!-- wp:nds/accordion {} -->
<div class="nds-accordion nds-accordion--open">
  <h3 class="nds-accordion__heading">
    <button type="button" class="nds-accordion__trigger" id="accordion-how-do-i-register-a-business-trigger" aria-expanded="true" aria-controls="accordion-how-do-i-register-a-business-panel" >
      <span class="nds-accordion__title">
        How do I register a business?
      </span>
      <span class="nds-accordion__icon-wrap" aria-hidden="true">
        <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-minus-small">
          </use>
        </svg>
      </span>
    </button>
  </h3>
  <div id="accordion-how-do-i-register-a-business-panel" class="nds-accordion__panel">
    <div class="nds-accordion__content">
      Register with the Corporate Affairs Commission online. It takes about 3 days.
    </div>
  </div>
</div>
<!-- /wp:nds/accordion -->
```

### `/components/alert/`
```html
<!-- wp:nds/alert {} -->
<div class="nds-alert nds-alert--error nds-alert--default" role="alert">
  <div class="nds-alert__inner">
    <p class="nds-alert__title">
      There is a problem
    </p>
    <p class="nds-alert__message">
      The selected file must be smaller than 5MB
    </p>
  </div>
</div>
<!-- /wp:nds/alert -->
```

### `/components/badge/`
```html
<!-- wp:nds/badge {} -->
<span class="nds-badge nds-badge--standard nds-badge--success">
  <span class="nds-badge__label">
    Approved
  </span>
</span>
<!-- /wp:nds/badge -->
```

### `/components/banner/`
```html
<!-- wp:nds/banner {} -->
<section class="nds-banner nds-banner--site-wide" aria-label="Site announcement">
  <div class="nds-banner__inner">
    <div class="nds-banner__layout">
      <div class="nds-banner__content">
        <p class="nds-banner__message">
          Online services unavailable Saturday 8 November, 10pm to 2am.
        </p>
        <div class="nds-banner__link-row">
          <a class="nds-link nds-link--md nds-banner__link" href="/notice">
            Read the notice
          </a>
        </div>
      </div>
      <button type="button" class="nds-banner__dismiss" aria-label="Dismiss announcement">
        <svg class="nds-banner__dismiss-icon" width="24" height="24" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close">
          </use>
        </svg>
      </button>
    </div>
  </div>
</section>
<!-- /wp:nds/banner -->
```

### `/components/breadcrumb/`
```html
<!-- wp:nds/breadcrumb {} -->
<nav class="nds-breadcrumb" aria-label="Breadcrumb">
  <ol class="nds-breadcrumb__list">
    <li class="nds-breadcrumb__item">
      <a class="nds-breadcrumb__link" href="/">
        Home
      </a>
    </li>
    <li class="nds-breadcrumb__item">
      <a class="nds-breadcrumb__link" href="/services">
        Services
      </a>
    </li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--parent">
      <a class="nds-breadcrumb__link" href="/services/births-and-deaths">
        Births and deaths
      </a>
    </li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--current" aria-current="page">
      Request a copy of a birth certificate
    </li>
  </ol>
</nav>
<!-- /wp:nds/breadcrumb -->
```

### `/components/button/`
```html
<!-- wp:nds/button {"type":"primary","size":"md","icon":true} -->
<a
  href="/apply"
  class="nds-button nds-button--primary nds-button--md"
>
  Start your application
  <svg class="nds-button__icon" aria-hidden="true" focusable="false" width="16" height="16">
    <use href="#nds-icon-arrow-right"></use>
  </svg>
</a>
<!-- /wp:nds/button -->
```

### `/components/card/`
```html
<!-- wp:nds/card {} -->
<article class="nds-card nds-card--clickable">
  <div class="nds-card__media">
    <img class="nds-card__image" src="/images/news/postcode.jpg" alt="">
  </div>
  <div class="nds-card__content">
    <div class="nds-card__text">
      <p class="nds-card__caption">
        1 Oct 2026
      </p>
      <h3 class="nds-card__title">
        <a class="nds-card__link" href="/news/national-postcode-system">
          Nigeria launches its national digital postcode system
        </a>
      </h3>
      <p class="nds-card__body">
        Every addressable building gets an 11-character code.
      </p>
    </div>
  </div>
</article>
<!-- /wp:nds/card -->
```

### `/components/checkbox/`
```html
<!-- wp:nds/checkbox {} -->
<div class="nds-checkbox">
  <input class="nds-checkbox__input" type="checkbox" id="email" name="contact" value="email" />
  <label class="nds-checkbox__label" for="email">
    <span class="nds-checkbox__control" aria-hidden="true">
    </span>
    <span class="nds-checkbox__text">
      Email
    </span>
  </label>
</div>
<!-- /wp:nds/checkbox -->
```

### `/components/contact-block/`
```html
<!-- wp:nds/contact-block {} -->
<address class="nds-contact-block nds-contact-block--full">
  <h2 class="nds-contact-block__heading">
    Contact us
  </h2>
  <div class="nds-contact-block__items">
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-mail">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Email
        </p>
        <a class="nds-link nds-link--lg" href="mailto:info@fmcide.gov.ng">
          info@fmcide.gov.ng
        </a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-phone">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Phone
        </p>
        <a class="nds-link nds-link--lg" href="tel:+2348001234567">
          0800 123 4567
        </a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-map-pin">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Offices
        </p>
        <div class="nds-contact-item__entries">
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Federal Capital Territory
            </p>
            <p class="nds-contact-item__entry-text">
              Federal Secretariat, Phase 1
              <br />
              Shehu Shagari Way, Abuja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Lagos
            </p>
            <p class="nds-contact-item__entry-text">
              Alausa Secretariat, Block 5
              <br />
              Ikeja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Kano
            </p>
            <p class="nds-contact-item__entry-text">
              Audu Bako Secretariat
              <br />
              Kano
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-clock">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Opening hours
        </p>
        <p class="nds-contact-item__text">
          Monday to Friday, 8am to 4pm
          <br />
          Closed on public holidays
        </p>
      </div>
    </div>
  </div>
</address>
<!-- /wp:nds/contact-block -->
```

### `/components/cookie/`
```html
<!-- wp:nds/cookie {} -->
<section class="nds-cookie" aria-labelledby="cookie-title">
  <div class="nds-cookie__frame">
    <div class="nds-cookie__strip" aria-hidden="true">
    </div>
    <div class="nds-cookie__panel">
      <div class="nds-cookie__inner">
        <div class="nds-cookie__content">
          <h2 class="nds-cookie__title" id="cookie-title">
            We use cookies to improve this website
          </h2>
          <p class="nds-cookie__message">
            <span class="nds-cookie__message-lead">
              We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our&nbsp;
            </span>
            <a class="nds-link nds-link--md" href="/privacy">
              Privacy Policy
            </a>
            <span class="nds-cookie__message-tail">
              .
            </span>
          </p>
        </div>
        <div class="nds-cookie__actions">
          <button type="button" class="nds-button nds-button--secondary nds-button--md">
            Accept
          </button>
          <button type="button" class="nds-button nds-button--tertiary nds-button--md">
            Reject
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- /wp:nds/cookie -->
```

### `/components/data-table/`
```html
<!-- wp:nds/data-table {} -->
<div class="nds-data-table nds-data-table--sortable">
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
</div>
<!-- /wp:nds/data-table -->
```

### `/components/date-input/`
```html
<!-- wp:nds/date-input {} -->
<fieldset class="nds-date-input nds-date-input--typed" id="date-of-birth" aria-describedby="date-of-birth-hint">
  <legend class="nds-date-input__legend">
    Date of birth
    <span class="nds-date-input__required" aria-hidden="true">
      *
    </span>
  </legend>
  <p class="nds-date-input__hint" id="date-of-birth-hint">
    For example, 27 3 2007
  </p>
  <div class="nds-date-input__boxes">
    <div class="nds-date-input__part nds-date-input__part--day">
      <label class="nds-date-input__part-label" for="date-of-birth-day">
        Day
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-day" name="date-of-birth-day" autocomplete="bday-day" />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--month">
      <label class="nds-date-input__part-label" for="date-of-birth-month">
        Month
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-month" name="date-of-birth-month" autocomplete="bday-month" />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--year">
      <label class="nds-date-input__part-label" for="date-of-birth-year">
        Year
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-year" name="date-of-birth-year" autocomplete="bday-year" />
      </div>
    </div>
  </div>
</fieldset>
<!-- /wp:nds/date-input -->
```

### `/components/error-summary/`
```html
<!-- wp:nds/error-summary {} -->
<div class="nds-error-summary" role="alert" tabindex="-1">
  <div class="nds-error-summary__inner">
    <div class="nds-error-summary__heading">
      <span class="nds-error-summary__icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" focusable="false" aria-hidden="true">
          <path d="M10 5.5v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="10" cy="14.5" r="1" fill="currentColor"/>
        </svg>
      </span>
      <h2 class="nds-error-summary__title">
        There is a problem
      </h2>
    </div>
    <ul class="nds-error-summary__list">
      <li>
        <a class="nds-error-summary__link" href="#first-name">
          Enter your first name
        </a>
      </li>
      <li>
        <a class="nds-error-summary__link" href="#last-name">
          Enter your last name
        </a>
      </li>
    </ul>
  </div>
</div>
<!-- /wp:nds/error-summary -->
```

### `/components/file-upload/`
```html
<!-- wp:nds/file-upload {} -->
<div class="nds-file-upload nds-file-upload--selected">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="upload-your-id-document-input">
      Upload your ID document
    </label>
    <span class="nds-file-upload__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-file-upload__zone">
    <input class="nds-file-upload__input" type="file" id="upload-your-id-document-input" name="upload-your-id-document" accept=".pdf,.jpg,.jpeg,.png" aria-describedby="upload-your-id-document-input-hint" />
    <div class="nds-file-upload__file">
      <label class="nds-file-upload__change nds-button nds-button--tertiary nds-button--md" for="upload-your-id-document-input">
        Change file
      </label>
      <div class="nds-file-upload__meta">
        <svg class="nds-file-upload__file-icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-file">
          </use>
        </svg>
        <div class="nds-file-upload__file-text">
          <span class="nds-file-upload__name">
            national-id-card.pdf
          </span>
          <span class="nds-file-upload__details">
            PDF, 1.2MB
          </span>
        </div>
      </div>
      <button type="button" class="nds-file-upload__remove nds-button nds-button--tertiary nds-button--sm nds-button--icon-only" aria-label="Remove national-id-card.pdf">
        <svg class="nds-button__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close">
          </use>
        </svg>
      </button>
    </div>
  </div>
  <p class="nds-file-upload__hint" id="upload-your-id-document-input-hint">
    PDF, JPG or PNG. Maximum 5MB.
  </p>
  <p class="nds-sr-only" id="upload-your-id-document-input-live" aria-live="polite" aria-atomic="true">
    national-id-card.pdf selected
  </p>
</div>
<!-- /wp:nds/file-upload -->
```

### `/components/footer/`
```html
<!-- wp:nds/footer {"layout":"columns"} -->
<footer class="nds-footer" aria-label="Site footer">
  <div class="nds-footer__inner">
    <div class="nds-footer__identity-row">
      <a class="nds-footer__identity" href="/">
        <img class="nds-footer__logo" src="/images/coat-of-arms.png" alt="">
        <span class="nds-footer__name">
          <span class="nds-footer__name-prefix">
            Federal Ministry of
          </span>
          <span class="nds-footer__name-text">
            Communications, Innovation and Digital Economy
          </span>
        </span>
      </a>
      <div class="nds-footer__social">
        <p class="nds-footer__social-label">
          Follow us
        </p>
        <ul class="nds-footer__social-list">
          <li>
            <a class="nds-footer__social-link" href="https://www.facebook.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-facebook">
                </use>
              </svg>
              <span class="nds-sr-only">
                Facebook
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://x.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-x">
                </use>
              </svg>
              <span class="nds-sr-only">
                X
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.instagram.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-instagram">
                </use>
              </svg>
              <span class="nds-sr-only">
                Instagram
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.linkedin.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-linkedin">
                </use>
              </svg>
              <span class="nds-sr-only">
                LinkedIn
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.youtube.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-youtube">
                </use>
              </svg>
              <span class="nds-sr-only">
                YouTube
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="nds-footer__body">
      <nav class="nds-footer__groups" aria-label="Footer">
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            Services
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/services/passports">
                Passports
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/visas">
                Visas and permits
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/citizenship">
                Citizenship
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/births-and-deaths">
                Births and deaths
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/fees">
                Fees and payments
              </a>
            </li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            About us
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/about">
                Who we are
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/mandate">
                Our mandate
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/leadership">
                Leadership
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/agencies">
                Agencies
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/careers">
                Careers
              </a>
            </li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            News and media
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/news/press-releases">
                Press releases
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/speeches">
                Speeches
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/events">
                Events
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/publications">
                Publications
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/photos">
                Photo gallery
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <div class="nds-footer__contact">
        <h2 class="nds-footer__heading">
          Contact us
        </h2>
        <address class="nds-footer__address">
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-mail">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Email
              </p>
              <a class="nds-footer__contact-value" href="mailto:info@fmcide.gov.ng">
                info@fmcide.gov.ng
              </a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-phone">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Phone
              </p>
              <a class="nds-footer__contact-value" href="tel:+2348001234567">
                0800 123 4567
              </a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-map-pin">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Address
              </p>
              <p class="nds-footer__contact-region">
                Federal Capital Territory
              </p>
              <p class="nds-footer__contact-value">
                Federal Secretariat, Phase 1
                <br>
                Shehu Shagari Way, Abuja
              </p>
            </div>
          </div>
        </address>
      </div>
    </div>
    <div class="nds-footer__legal">
      <ul class="nds-footer__legal-links">
        <li>
          <a class="nds-footer__link" href="/privacy">
            Privacy policy
          </a>
        </li>
        <li>
          <button type="button" class="nds-footer__link" data-nds-cookie-settings>
            Cookie settings
          </button>
        </li>
        <li>
          <a class="nds-footer__link" href="/accessibility">
            Accessibility statement
          </a>
        </li>
        <li>
          <a class="nds-footer__link" href="/terms">
            Terms of use
          </a>
        </li>
      </ul>
      <p class="nds-footer__copyright">
        © 2026 Federal Ministry of Communications, Innovation and Digital Economy
      </p>
    </div>
  </div>
</footer>
<!-- /wp:nds/footer -->
```

### `/components/form-field/`
```html
<!-- wp:nds/text-input {"type":"text"} -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="first-name">
      First name
    </label>
    <span class="nds-text-input__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input class="nds-text-input__control" type="text" id="first-name" name="first-name" aria-describedby="first-name-hint" value="Ada" autocomplete="given-name" required />
  </div>
  <p class="nds-text-input__hint" id="first-name-hint">
    As it appears on your ID
  </p>
</div>
<!-- /wp:nds/text-input -->
```

### `/components/header/`
```html
<!-- wp:nds/site-header /-->
```

### `/components/key-figures/`
```html
<!-- wp:html -->
<div class="nds-key-figures" data-count-up="true">
  <ul class="nds-key-figures__list">
    <li class="nds-key-figures__item">
          <span class="nds-sr-only">30,000 fellows trained in phase 1, from December 2023</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">30,000</p>
          <p class="nds-key-figures__label" aria-hidden="true">fellows trained in phase 1, from December 2023</p>
        </li>
        <li class="nds-key-figures__item">
          <span class="nds-sr-only">270,000 places in phase 2, across three cohorts</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">270,000</p>
          <p class="nds-key-figures__label" aria-hidden="true">places in phase 2, across three cohorts</p>
        </li>
        <li class="nds-key-figures__item">
          <span class="nds-sr-only">36 states plus the FCT. states where training runs</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">36 + FCT</p>
          <p class="nds-key-figures__label" aria-hidden="true">states where training runs</p>
        </li>
  </ul>
  <p class="nds-key-figures__source">Source: 3MTT programme website, November 2026.</p>
</div>
<!-- /wp:html -->
```

### `/components/language-switcher/`
```html
<!-- wp:nds/language-switcher {} -->
<nav class="nds-language-switcher nds-language-switcher--desktop" aria-label="Language">
  <div class="nds-language-switcher__inner">
    <button type="button" class="nds-language-switcher__trigger" id="language-switcher-trigger" aria-expanded="false" aria-controls="language-switcher-menu" aria-label="Language: English" >
      <span class="nds-language-switcher__icon" aria-hidden="true">
        <svg class="nds-language-switcher__icon-svg" focusable="false">
          <use href="#nds-icon-globe">
          </use>
        </svg>
      </span>
      <span class="nds-language-switcher__current">
        English
      </span>
      <span class="nds-language-switcher__caret" aria-hidden="true">
        <svg class="nds-language-switcher__caret-svg" focusable="false">
          <use href="#nds-icon-caret">
          </use>
        </svg>
      </span>
    </button>
    <div class="nds-select__menu nds-language-switcher__menu" id="language-switcher-menu" hidden>
      <ul class="nds-select__menu-list nds-language-switcher__list">
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option nds-select__menu-option--chosen" href="/en/" lang="en" hreflang="en" aria-current="true">
            <span class="nds-select__menu-option-label">
              English
            </span>
            <svg class="nds-select__menu-option-check" aria-hidden="true" focusable="false">
              <use href="#nds-icon-check">
              </use>
            </svg>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/ha/" lang="ha" hreflang="ha">
            <span class="nds-select__menu-option-label">
              Hausa
            </span>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/ig/" lang="ig" hreflang="ig">
            <span class="nds-select__menu-option-label">
              Igbo
            </span>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/yo/" lang="yo" hreflang="yo">
            <span class="nds-select__menu-option-label">
              Yorùbá
            </span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
<!-- /wp:nds/language-switcher -->
```

### `/components/link/`
```html
<!-- wp:nds/link {"size":"md"} -->
<a href="/applications/status" class="nds-link">Check your application status</a>
<!-- /wp:nds/link -->
```

### `/components/lockup/`
```html
<!-- wp:nds/lockup {} -->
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
<!-- /wp:nds/lockup -->
```

### `/components/modal/`
```html
<!-- wp:html -->
<div class="nds-modal-host">
  <div class="nds-modal-scrim" aria-hidden="true"></div>
  <dialog
    class="nds-modal nds-modal--dialog"
    open
     aria-labelledby="modal-demo-title"
    aria-modal="true"
  >
    <div class="nds-modal__panel">
      <header class="nds-modal__header">
        <div class="nds-modal__title-row"><h2 class="nds-modal__title" id="modal-demo-title">Submit your application?</h2></div>
        <button type="button" class="nds-modal__close" aria-label="Close">
          <svg class="nds-modal__close-icon" width="20" height="20" focusable="false" aria-hidden="true">
            <use href="#nds-icon-close"></use>
          </svg>
        </button>
      </header>
      <div class="nds-modal__body">
        <div class="nds-modal__content">
          <div class="nds-modal__slot">
            <div class="nds-checkbox">
          <input class="nds-checkbox__input" type="checkbox" id="modal-demo-confirm" name="modal-demo-confirm" value="1" />
          <label class="nds-checkbox__label" for="modal-demo-confirm">
            <span class="nds-checkbox__control" aria-hidden="true"></span>
            <span class="nds-checkbox__text">I confirm the details are correct</span>
          </label>
        </div>
          </div>
        </div>
      </div>
      <footer class="nds-modal__footer">
        <div class="nds-modal__footer-actions">
          <button type="button" class="nds-button nds-button--tertiary nds-button--sm">Disagree</button>
          <button type="button" class="nds-button nds-button--primary nds-button--sm">Agree</button>
        </div>
      </footer>
    </div>
  </dialog>
</div>
<!-- /wp:html -->
```

### `/components/pagination/`
```html
<!-- wp:nds/pagination {} -->
<nav class="nds-pagination" aria-label="Pagination">
  <ul class="nds-pagination__list">
    <li class="nds-pagination__item">
      <a class="nds-pagination__link nds-pagination__link--prev" href="?page=6" rel="prev">
        <svg class="nds-pagination__icon" aria-hidden="true" focusable="false">
          <use href="#nds-icon-arrow-left">
          </use>
        </svg>
        <span class="nds-pagination__label">
          Previous
        </span>
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=1" aria-label="Page 1">
        1
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">
      …
    </li>
    <li class="nds-pagination__item nds-pagination__item--desktop">
      <a class="nds-pagination__link" href="?page=6" aria-label="Page 6">
        6
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=7" aria-label="Page 7" aria-current="page">
        7
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--desktop">
      <a class="nds-pagination__link" href="?page=8" aria-label="Page 8">
        8
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">
      …
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=20" aria-label="Page 20">
        20
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link nds-pagination__link--next" href="?page=8" rel="next">
        <span class="nds-pagination__label">
          Next
        </span>
        <svg class="nds-pagination__icon" aria-hidden="true" focusable="false">
          <use href="#nds-icon-arrow-right">
          </use>
        </svg>
      </a>
    </li>
  </ul>
</nav>
<!-- /wp:nds/pagination -->
```

### `/components/radio/`
```html
<!-- wp:nds/radio {} -->
<div class="nds-radio">
  <input class="nds-radio__input" type="radio" id="yes" name="name-change" value="yes" />
  <label class="nds-radio__label" for="yes">
    <span class="nds-radio__control" aria-hidden="true">
    </span>
    <span class="nds-radio__text">
      Yes
    </span>
  </label>
</div>
<!-- /wp:nds/radio -->
```

### `/components/select/`
```html
<!-- wp:nds/select {"label":"State"} -->
<div class="nds-select">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="state-label" for="state">
      State
    </label>
    <span class="nds-select__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-select__control-wrap">
    <select class="nds-select__control" id="state" name="state" required aria-describedby="state-hint" >
      <option value="">
        Select a state
      </option>
      <option value="lagos" selected>
        Lagos
      </option>
      <option value="abuja">
        Federal Capital Territory
      </option>
      <option value="kano">
        Kano
      </option>
      <option value="rivers">
        Rivers
      </option>
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret">
        </use>
      </svg>
    </span>
  </div>
  <p class="nds-select__hint" id="state-hint">
    Where you live, so we can send your message to the right office.
  </p>
</div>
<!-- /wp:nds/select -->
```

### `/components/tabs/`
```html
<!-- wp:nds/tabs {} -->
<div class="nds-tabs nds-tabs--enhanced">
  <div class="nds-tabs__bar">
    <div class="nds-tabs__list" role="tablist" aria-label="Passport application">
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-1" aria-selected="true" aria-controls="tabs-panel-1" tabindex="0">
        Overview
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-2" aria-selected="false" aria-controls="tabs-panel-2" tabindex="-1">
        Who can apply
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-3" aria-selected="false" aria-controls="tabs-panel-3" tabindex="-1">
        What you need
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-4" aria-selected="false" aria-controls="tabs-panel-4" tabindex="-1">
        Fees
      </button>
    </div>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-1" aria-labelledby="tabs-tab-1" tabindex="0">
    <h2 class="nds-tabs__heading">
      Overview
    </h2>
    <p>
      Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-2" aria-labelledby="tabs-tab-2" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      Who can apply
    </h2>
    <p>
      Any Nigerian citizen can apply. A parent or guardian applies for children under 18.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-3" aria-labelledby="tabs-tab-3" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      What you need
    </h2>
    <p>
      Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-4" aria-labelledby="tabs-tab-4" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      Fees
    </h2>
    <p>
      The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.
    </p>
  </div>
</div>
<!-- /wp:nds/tabs -->
```

### `/components/text-input/`
```html
<!-- wp:nds/text-input {"type":"text"} -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="first-name">
      First name
    </label>
    <span class="nds-text-input__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input class="nds-text-input__control" type="text" id="first-name" name="first-name" aria-describedby="first-name-hint" value="Ada" required />
  </div>
  <p class="nds-text-input__hint" id="first-name-hint">
    As it appears on your ID
  </p>
</div>
<!-- /wp:nds/text-input -->
```

### `/components/textarea/`
```html
<!-- wp:nds/textarea {"rows":5} -->
<div class="nds-textarea">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="your-message">
      Your message
    </label>
    <span class="nds-textarea__required" aria-hidden="true">
      *
    </span>
  </div>
  <textarea class="nds-textarea__control" id="your-message" name="your-message" rows="5" required aria-describedby="your-message-hint" >
    I'd like to know the opening hours of the Ikeja office.
  </textarea>
  <p class="nds-textarea__hint" id="your-message-hint">
    Don't include your NIN, BVN or bank details
  </p>
</div>
<!-- /wp:nds/textarea -->
```

### `/components/toast/`
```html
<!-- wp:nds/toast {} -->
<div class="nds-toast nds-toast--success" role="status">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <svg class="nds-toast__status-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-success">
        </use>
      </svg>
    </div>
    <div class="nds-toast__content">
      <p class="nds-toast__title">
        Changes saved
      </p>
      <p class="nds-toast__message">
        Your profile details have been updated.
      </p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close">
        </use>
      </svg>
    </button>
  </div>
</div>
<!-- /wp:nds/toast -->
```

### `/components/toggle/`
```html
<!-- wp:nds/toggle {} -->
<div class="nds-toggle">
  <div class="nds-toggle__row">
    <span class="nds-toggle__label" id="email-updates">
      Email updates
    </span>
    <div class="nds-toggle__control">
      <button type="button" class="nds-toggle__switch" role="switch" aria-checked="false" aria-labelledby="email-updates" >
        <span class="nds-toggle__track" aria-hidden="true">
          <span class="nds-toggle__knob">
          </span>
        </span>
      </button>
      <span class="nds-toggle__status" aria-hidden="true">
        Off
      </span>
    </div>
  </div>
</div>
<!-- /wp:nds/toggle -->
```

### `/components/video-embed/`
```html
<!-- wp:nds/video-embed {} -->
<figure class="nds-video-embed nds-video-embed--desktop">
  <div class="nds-video-embed__media">
    <video class="nds-video-embed__video" controls preload="none" width="640" height="360" poster="/media/register-business-poster.jpg" >
      <source src="/media/register-business.mp4" type="video/mp4" />
      <track kind="captions" src="/media/register-business-captions.vtt" srclang="en" label="English" />
    </video>
  </div>
  <figcaption class="nds-video-embed__body">
    <p class="nds-video-embed__title">
      How to register a business name
    </p>
    <p class="nds-video-embed__description">
      A walk-through of the online steps, from creating an account to paying the fee.
    </p>
  </figcaption>
</figure>
<!-- /wp:nds/video-embed -->
```

### `/getting-started/developers/`
```html
<!-- wp:nds/button {"type":"primary"} -->
<button class="nds-button nds-button--primary" type="submit">Continue</button>
<!-- /wp:nds/button -->
```

