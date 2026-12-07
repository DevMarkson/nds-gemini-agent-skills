# `@nigerian-design-system/react` API & Usage Reference (v1.1.0)

Generated directly from `@nigerian-design-system/react@1.1.0` TypeScript declarations (`dist/index.d.ts`) and live `https://www.design.gov.ng/` React examples.

## 1. Official Component Usage Examples (From `design.gov.ng`)

### `/components/accordion/`
```tsx
import { Accordion } from "@nigerian-design-system/react";

<Accordion
  title="How do I register a business?"
  content="Register with the Corporate Affairs Commission online. It takes about 3 days."
  open
  onToggle={(nextOpen) => {
    // Toggle hidden on the panel and aria-expanded on the header button
  }}
/>
```

### `/components/alert/`
```tsx
import { Alert } from "@nigerian-design-system/react";

<Alert
  status="error"
  title="There is a problem"
  message="The selected file must be smaller than 5MB"
/>
```

### `/components/badge/`
```tsx
import { Badge } from "@nigerian-design-system/react";

<Badge
  label="Approved"
  variant="success"
/>
```

### `/components/banner/`
```tsx
import { Banner } from "@nigerian-design-system/react";

<Banner
  type="site-wide"
  message="Online services unavailable Saturday 8 November, 10pm to 2am."
  linkText="Read the notice"
  linkHref="/notice"
/>
```

### `/components/breadcrumb/`
```tsx
import { Breadcrumb } from "@nigerian-design-system/react";

<Breadcrumb
  items={[
    { text: "Home", href: "/" },
    { text: "Services", href: "/services" },
    { text: "Births and deaths", href: "/services/births-and-deaths" },
  ]}
  current="Request a copy of a birth certificate"
/>
```

### `/components/button/`
```tsx
// Import the component
import { Button, ArrowRight } from "@nigerian-design-system/react";

// Use it
<Button variant="primary" size="md" icon={<ArrowRight />}>
  Start your application
</Button>
```

### `/components/card/`
```tsx
import { Card } from "@nigerian-design-system/react";

<Card
  href="/news/national-postcode-system"
  caption="1 Oct 2026"
  title="Nigeria launches its national digital postcode system"
  body="Every addressable building gets an 11-character code."
  image={{ src: "/images/news/postcode.jpg", alt: "" }}
/>
```

### `/components/checkbox/`
```tsx
import { Checkbox } from "@nigerian-design-system/react";

<Checkbox
  label="Email"
  name="contact"
  value="email"
/>
```

### `/components/contact-block/`
```tsx
import { ContactBlock } from "@nigerian-design-system/react";

<ContactBlock
  heading="Contact us"
/>
```

### `/components/cookie/`
```tsx
import { CookieBanner } from "@nigerian-design-system/react";

<CookieBanner
  privacyHref="/privacy"
/>
```

### `/components/data-table/`
```tsx
import { DataTable } from "@nigerian-design-system/react";

<DataTable
  caption="Passport applications by office"
  variant="sortable"
  sortBy="applications"
/>
```

### `/components/date-input/`
```tsx
import { DateInput } from "@nigerian-design-system/react";

<DateInput
  legend="Date of birth"
  type="typed"
  hint="For example, 27 3 2007"
  required
/>
```

### `/components/error-summary/`
```tsx
import { ErrorSummary } from "@nigerian-design-system/react";

<ErrorSummary
  title="There is a problem"
  errors={[{ href: "#first-name", text: "Enter your first name" }, { href: "#last-name", text: "Enter your last name" }]}
/>
```

### `/components/file-upload/`
```tsx
import { FileUpload } from "@nigerian-design-system/react";

<FileUpload
  label="Upload your ID document"
  required
  hint="PDF, JPG or PNG. Maximum 5MB."
  accept=".pdf,.jpg,.jpeg,.png"
/>
```

### `/components/footer/`
```tsx
import { Footer } from "@nigerian-design-system/react";

<Footer
  organisation={{ name: "Communications, Innovation and Digital Economy", href: "/", logoSrc: "/images/coat-of-arms.png", prefix: "Federal Ministry of" }}
  groups={[
    {
      heading: "Services",
      links: [
        { text: "Passports", href: "/services/passports" },
        { text: "Visas and permits", href: "/services/visas" },
        { text: "Citizenship", href: "/services/citizenship" },
        { text: "Births and deaths", href: "/services/births-and-deaths" },
        { text: "Fees and payments", href: "/services/fees" },
      ],
    },
    {
      heading: "About us",
      links: [
        { text: "Who we are", href: "/about" },
        { text: "Our mandate", href: "/about/mandate" },
        { text: "Leadership", href: "/about/leadership" },
        { text: "Agencies", href: "/about/agencies" },
        { text: "Careers", href: "/careers" },
      ],
    },
    {
      heading: "News and media",
      links: [
        { text: "Press releases", href: "/news/press-releases" },
        { text: "Speeches", href: "/news/speeches" },
        { text: "Events", href: "/news/events" },
        { text: "Publications", href: "/publications" },
        { text: "Photo gallery", href: "/news/photos" },
      ],
    }
  ]}
  contact={{ email: "info@fmcide.gov.ng", phone: { display: "0800 123 4567", tel: "+2348001234567" }, address: { region: "Federal Capital Territory", lines: ["Federal Secretariat, Phase 1", "Shehu Shagari Way, Abuja"] } }}
  social={[
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "X", href: "https://x.com/" },
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/" },
    { name: "YouTube", href: "https://www.youtube.com/" }
  ]}
  legal={[ { text: "Privacy policy", href: "/privacy" },  { text: "Cookie settings", cookieSettings: true },  { text: "Accessibility statement", href: "/accessibility" },  { text: "Terms of use", href: "/terms" } ]}
  copyright="© 2026 Federal Ministry of Communications, Innovation and Digital Economy"
/>
```

### `/components/form-field/`
```tsx
// Import the component
import { TextInput } from "@nigerian-design-system/react";
// Use it
<TextInput
  label="First name"
  hint="As it appears on your ID"
  value="Ada"
  required
/>
```

### `/components/header/`
```tsx
<Header
  device="desktop"
  organisation={{ type: "ministry", name: "Communications, Innovation and Digital Economy", href: "/" }}
  navigationItems={[
    { label: "Home", href: "/", current: true },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ]}
  showSearch
  showReportGov
/>
```

### `/components/key-figures/`
```tsx
import { KeyFigures } from "@nigerian-design-system/react";

<KeyFigures
  divider={true}
  align="center"
  source="Source: 3MTT programme website, November 2026."
  countUp={true}
  items={[/* value, label, fullValue */]}
/>
```

### `/components/language-switcher/`
```tsx
import { LanguageSwitcher } from "@nigerian-design-system/react";

<LanguageSwitcher current="en" languages={languages} />
```

### `/components/link/`
```tsx
// Import the component
import { Link } from "@nigerian-design-system/react";

// Use it
<Link href="/applications/status" size="md">
  Check your application status
</Link>
```

### `/components/lockup/`
```tsx
import { Lockup } from "@nigerian-design-system/react";

<Lockup type="ministry" name="Interior" href="/" />
```

### `/components/modal/`
```tsx
import { Modal } from "@nigerian-design-system/react";

<Modal
  type="dialog"
  title="Submit your application?"
  showTitle={true}
  confirmLabel="Agree"
  showCancel={true}
>
  {/* Your content */}
</Modal>
```

### `/components/pagination/`
```tsx
import { Pagination } from "@nigerian-design-system/react";

<Pagination
  currentPage={7}
  totalPages={20}
  hrefTemplate="?page={n}"
/>
```

### `/components/radio/`
```tsx
import { Radio } from "@nigerian-design-system/react";

<Radio
  label="Yes"
  name="name-change"
  value="yes"
/>
```

### `/components/select/`
```tsx
// Import the component
import { Select } from "@nigerian-design-system/react";
// Use it
<Select
  label="State"
  hint="Where you live, so we can send your message to the right office."
  required
/>
```

### `/components/tabs/`
```tsx
import { Tabs } from "@nigerian-design-system/react";

<Tabs
  label="Passport application"
  tabs={[
    { label: "Overview", content: <p>Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.</p> },
    { label: "Who can apply", content: <p>Any Nigerian citizen can apply. A parent or guardian applies for children under 18.</p> },
    { label: "What you need", content: <p>Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.</p> },
    { label: "Fees", content: <p>The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.</p> },
  ]}
/>
```

### `/components/text-input/`
```tsx
// Import the component
import { TextInput } from "@nigerian-design-system/react";
// Use it
<TextInput
  label="First name"
  hint="As it appears on your ID"
  value="Ada"
  required
/>
```

### `/components/textarea/`
```tsx
// Import the component
import { Textarea } from "@nigerian-design-system/react";
// Use it
<Textarea
  label="Your message"
  hint="Don't include your NIN, BVN or bank details"
  value="I'd like to know the opening hours of the Ikeja office."
  required
/>
```

### `/components/toast/`
```tsx
import { Toast } from "@nigerian-design-system/react";

<Toast
  state="success"
  title="Changes saved"
  message="Your profile details have been updated."
/>
```

### `/components/toggle/`
```tsx
import { Toggle } from "@nigerian-design-system/react";

<Toggle
  label="Email updates"
  onChange={(next) => {
    // Save immediately, then announce e.g. "Email updates turned on"
  }}
/>
```

### `/components/video-embed/`
```tsx
import { VideoEmbed } from "@nigerian-design-system/react";

<VideoEmbed
  title="How to register a business name"
  description="A walk-through of the online steps, from creating an account to paying the fee."
/>
```

### `/getting-started/developers/`
```tsx
import { Button } from "@nigerian-design-system/react";

<Button variant="primary" type="submit">
  Continue
</Button>
```

## 2. Complete TypeScript Declarations (`dist/index.d.ts`)

```ts
import * as react from 'react';
import { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes, HTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, FieldsetHTMLAttributes, FormEventHandler, SVGProps } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'outline' | 'special';
type ButtonSize = 'sm' | 'md';
type ButtonSharedProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    icon?: ReactNode;
    iconOnly?: boolean;
    className?: string;
    children?: ReactNode;
};
type ButtonAsButtonProps = ButtonSharedProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined;
};
type ButtonAsLinkProps = ButtonSharedProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href'> & {
    href: string;
    /** Maps to aria-disabled + tabindex=-1; never the native disabled attribute on anchors. */
    disabled?: boolean;
};
type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;
/**
 * NDS Button — matches core `button.html` contract.
 * Use `href` to render an anchor; otherwise a `<button>`.
 * Icon is always trailing. Icon-only requires `aria-label` and no visible children text.
 */
declare const Button: react.ForwardRefExoticComponent<ButtonProps & react.RefAttributes<HTMLButtonElement | HTMLAnchorElement>>;

type LinkSize = 'sm' | 'md' | 'lg';
type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    size?: LinkSize;
    standalone?: boolean;
    className?: string;
    children: ReactNode;
    href: string;
};
/**
 * NDS Link — matches core `link.html` contract.
 * Always a real `<a href>`. Optional `standalone` adds `nds-link--standalone`.
 */
declare const Link: react.ForwardRefExoticComponent<Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    size?: LinkSize;
    standalone?: boolean;
    className?: string;
    children: ReactNode;
    href: string;
} & react.RefAttributes<HTMLAnchorElement>>;

type LanguageSwitcherLanguage = {
    name: string;
    lang: string;
    href: string;
};
type LanguageSwitcherSize = 'desktop' | 'mobile';
type LanguageSwitcherProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'> & {
    current: string;
    languages: readonly LanguageSwitcherLanguage[];
    navLabel?: ReactNode;
    menuHeader?: ReactNode;
    size?: LanguageSwitcherSize;
    triggerId?: string;
    menuId?: string;
    /** When true, menu is visible (matches core `open` example). */
    defaultOpen?: boolean;
    /** SPA callback — prevents navigation and closes the menu when a language is chosen. */
    onLanguageSelect?: (lang: string) => void;
    className?: string;
};
/**
 * NDS `language-switcher` — matches core `language-switcher.html` contract.
 */
declare function LanguageSwitcher({ current, languages, navLabel, menuHeader, size, triggerId: triggerIdProp, menuId: menuIdProp, defaultOpen, onLanguageSelect, className, ...rest }: LanguageSwitcherProps): react.JSX.Element;

type AlertStatus = 'info' | 'success' | 'warning' | 'error';
type AlertLayout = 'default' | 'compact';
type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'title'> & {
    status?: AlertStatus;
    layout?: AlertLayout;
    title?: ReactNode;
    message?: ReactNode;
    reference?: ReactNode;
    children?: ReactNode;
    className?: string;
};
/**
 * NDS Alert — matches core `alert.html` contract.
 * Pass `children` for custom body (e.g. error lists); otherwise use title/message/reference.
 */
declare const Alert: react.ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLDivElement>, "className" | "title"> & {
    status?: AlertStatus;
    layout?: AlertLayout;
    title?: ReactNode;
    message?: ReactNode;
    reference?: ReactNode;
    children?: ReactNode;
    className?: string;
} & react.RefAttributes<HTMLDivElement>>;

type BadgeType = 'standard' | 'dismissible' | 'numeric';
type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'error';
type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, 'className'> & {
    label: ReactNode;
    type?: BadgeType;
    variant?: BadgeVariant;
    icon?: ReactNode;
    removeLabel?: string;
    countLabel?: string;
    onRemove?: () => void;
    className?: string;
};
/**
 * NDS Badge — matches core `badge.html` contract.
 */
declare const Badge: react.ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLSpanElement>, "className"> & {
    label: ReactNode;
    type?: BadgeType;
    variant?: BadgeVariant;
    icon?: ReactNode;
    removeLabel?: string;
    countLabel?: string;
    onRemove?: () => void;
    className?: string;
} & react.RefAttributes<HTMLSpanElement>>;

type TextInputFieldType = 'text' | 'phone' | 'search';
type TextInputType = 'text' | 'email' | 'tel' | 'password' | 'number' | 'search' | 'url';
type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'id' | 'type'> & {
    id: string;
    name: string;
    label: ReactNode;
    fieldType?: TextInputFieldType;
    type?: TextInputType;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    optional?: boolean;
    searchLabel?: string;
    searchButtonLabel?: string;
    className?: string;
};
/**
 * NDS Text input — matches core `text-input.html` contract.
 * `fieldType="phone"` adds a +234 prefix. `fieldType="search"` has no visible label.
 */
declare const TextInput: react.ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "type" | "id"> & {
    id: string;
    name: string;
    label: ReactNode;
    fieldType?: TextInputFieldType;
    type?: TextInputType;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    optional?: boolean;
    searchLabel?: string;
    searchButtonLabel?: string;
    className?: string;
} & react.RefAttributes<HTMLInputElement>>;

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className' | 'id'> & {
    id: string;
    name: string;
    label: ReactNode;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    optional?: boolean;
    className?: string;
};
/**
 * NDS Textarea — matches core `textarea.html` contract.
 * When `maxLength` is set, the hint becomes a live character countdown.
 */
declare const Textarea: react.ForwardRefExoticComponent<Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "id"> & {
    id: string;
    name: string;
    label: ReactNode;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    optional?: boolean;
    className?: string;
} & react.RefAttributes<HTMLTextAreaElement>>;

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className' | 'id'> & {
    id: string;
    name: string;
    label: ReactNode;
    labelId?: string;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    optional?: boolean;
    optionalText?: string;
    className?: string;
};
/**
 * NDS Select — matches core `select.html` contract.
 * Pass native `<option>` (or `<optgroup>`) children.
 */
declare const Select: react.ForwardRefExoticComponent<Omit<SelectHTMLAttributes<HTMLSelectElement>, "className" | "id"> & {
    id: string;
    name: string;
    label: ReactNode;
    labelId?: string;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    optional?: boolean;
    optionalText?: string;
    className?: string;
} & react.RefAttributes<HTMLSelectElement>>;

type SelectDropdownOption = {
    value: string;
    label: string;
};
type SelectDropdownProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'> & {
    id: string;
    name: string;
    label: ReactNode;
    options: readonly SelectDropdownOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Shown above the menu options (Form/Select list pattern). */
    menuHeader?: ReactNode;
    labelId?: string;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    optional?: boolean;
    optionalText?: string;
    disabled?: boolean;
    required?: boolean;
    className?: string;
};
/**
 * NDS Form/Select custom list — button trigger and `nds-select__menu` (not a native OS picker).
 * Use `Select` when you need the core `select.html` native `<select>` contract for forms.
 */
declare function SelectDropdown({ id, name, label, options, value: valueProp, defaultValue, onValueChange, menuHeader, labelId, hint, hintId, errorMessage, errorMessageId, optional, optionalText, disabled, required, className, ...rest }: SelectDropdownProps): react.JSX.Element;

type ComboBoxState = 'default' | 'filled' | 'focus' | 'open' | 'disabled';
type ComboBoxOption = {
    value: string;
    label: string;
};
type ComboBoxProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'> & {
    id: string;
    label: ReactNode;
    listboxId: string;
    state?: ComboBoxState;
    error?: boolean;
    value?: string;
    defaultValue?: string;
    disabled?: boolean;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    liveMessage?: ReactNode;
    liveId?: string;
    options?: readonly ComboBoxOption[];
    /** Focused option label when `state` is `open` (first match). */
    focusedOptionLabel?: string;
    /** Filter text for `open-no-results` styling. */
    filterText?: string;
    className?: string;
};
/**
 * NDS Combo box — matches `combo-box.html`. Behaviour is app-owned; props mirror core contract snapshots.
 */
declare function ComboBox({ id, label, listboxId, state, error, value, defaultValue, disabled, hint, hintId, errorMessage, errorMessageId, liveMessage, liveId, options, focusedOptionLabel, filterText, className, ...rest }: ComboBoxProps): react.JSX.Element;

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'id' | 'type'> & {
    id: string;
    label: ReactNode;
    invalid?: boolean;
    className?: string;
};
type CheckboxGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'className'> & {
    legend: ReactNode;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    className?: string;
    children?: ReactNode;
};
/**
 * NDS Checkbox — matches core `checkbox.html` contract.
 */
declare const Checkbox: react.ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "type" | "id"> & {
    id: string;
    label: ReactNode;
    invalid?: boolean;
    className?: string;
} & react.RefAttributes<HTMLInputElement>>;
/**
 * NDS checkbox group — fieldset + legend wrapping `Checkbox` options.
 */
declare const CheckboxGroup: react.ForwardRefExoticComponent<Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "className"> & {
    legend: ReactNode;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    className?: string;
    children?: ReactNode;
} & react.RefAttributes<HTMLFieldSetElement>>;

type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'id' | 'type'> & {
    id: string;
    label: ReactNode;
    invalid?: boolean;
    className?: string;
};
type RadioGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'className'> & {
    legend: ReactNode;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    className?: string;
    children?: ReactNode;
};
/**
 * NDS Radio — matches core `radio.html` contract.
 */
declare const Radio: react.ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "type" | "id"> & {
    id: string;
    label: ReactNode;
    invalid?: boolean;
    className?: string;
} & react.RefAttributes<HTMLInputElement>>;
/**
 * NDS radio group — fieldset + legend wrapping `Radio` options.
 */
declare const RadioGroup: react.ForwardRefExoticComponent<Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "className"> & {
    legend: ReactNode;
    hint?: ReactNode;
    hintId?: string;
    errorMessage?: ReactNode;
    errorMessageId?: string;
    className?: string;
    children?: ReactNode;
} & react.RefAttributes<HTMLFieldSetElement>>;

type ToggleProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'onChange'> & {
    label: ReactNode;
    labelId?: string;
    on?: boolean;
    defaultOn?: boolean;
    onChange?: (on: boolean) => void;
    hint?: ReactNode;
    hintId?: string;
    className?: string;
};
/**
 * NDS Toggle — matches core `toggle.html` contract.
 * Immediate on/off setting with a visible On/Off status.
 */
declare const Toggle: react.ForwardRefExoticComponent<Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "onChange"> & {
    label: ReactNode;
    labelId?: string;
    on?: boolean;
    defaultOn?: boolean;
    onChange?: (on: boolean) => void;
    hint?: ReactNode;
    hintId?: string;
    className?: string;
} & react.RefAttributes<HTMLButtonElement>>;

type SearchFieldState = 'default' | 'active' | 'disabled';
type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'id' | 'type' | 'onSubmit'> & {
    id: string;
    name: string;
    label: ReactNode;
    showLabel?: boolean;
    state?: SearchFieldState;
    searchButtonLabel?: string;
    action?: string;
    method?: string;
    onSubmit?: FormEventHandler<HTMLFormElement>;
    onClear?: () => void;
    className?: string;
};
/**
 * NDS site search — form wrapper around the text-input `search` pattern (`nds-text-input--search`).
 * Clear appears when the field has a value. Contract for the standalone search-field spec is pending in core.
 */
declare const SearchField: react.ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "type" | "id" | "onSubmit"> & {
    id: string;
    name: string;
    label: ReactNode;
    showLabel?: boolean;
    state?: SearchFieldState;
    searchButtonLabel?: string;
    action?: string;
    method?: string;
    onSubmit?: FormEventHandler<HTMLFormElement>;
    onClear?: () => void;
    className?: string;
} & react.RefAttributes<HTMLInputElement>>;

type InputGroupDirection = 'stacked' | 'row';
type InputGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'className'> & {
    legend: ReactNode;
    hint?: ReactNode;
    hintId?: string;
    direction?: InputGroupDirection;
    /** Contract snapshots only — renders pre-filled field markup from core placeholders. */
    fieldsHtml?: string;
    className?: string;
    children?: ReactNode;
};
/**
 * Related text fields under one question — matches `input-group.html`.
 */
declare function InputGroup({ legend, hint, hintId, direction, fieldsHtml, className, children, ...rest }: InputGroupProps): react.JSX.Element;

type BreadcrumbItem = {
    label: ReactNode;
    href: string;
    /** Marks the parent step (`nds-breadcrumb__item--parent` on the list item). */
    parent?: boolean;
};
type BreadcrumbProps = Omit<HTMLAttributes<HTMLElement>, 'className'> & {
    items: BreadcrumbItem[];
    current: ReactNode;
    collapsed?: boolean;
    /** Middle trail levels when using the collapsed pattern (all start hidden). */
    collapsedHiddenItems?: BreadcrumbItem[];
    mobileParent?: boolean;
    className?: string;
};
/**
 * NDS Breadcrumb — matches core `breadcrumb.html` contract.
 */
declare function Breadcrumb({ items, current, collapsed, collapsedHiddenItems, mobileParent, className, ...rest }: BreadcrumbProps): react.JSX.Element;

type PaginationType = 'numbered' | 'prev-next' | 'table';
type PaginationProps = Omit<HTMLAttributes<HTMLElement>, 'className'> & {
    currentPage: number;
    totalPages: number;
    type?: PaginationType;
    /** Core spec `hrefTemplate`; `{n}` is replaced with the page number. */
    hrefTemplate?: string;
    /**
     * @deprecated Use `hrefTemplate`. A prefix without `{n}` is treated as `prefix{n}` (for example `#page-` → `#page-{n}`).
     */
    hrefPrefix?: string;
    ariaLabel?: string;
    className?: string;
    rowsId?: string;
    rowsPerPage?: '10' | '25' | '50' | '100';
    countLabel?: ReactNode;
};
/**
 * NDS Pagination — matches core `pagination.html` contract.
 */
declare function Pagination({ currentPage, totalPages, type, hrefTemplate, hrefPrefix, ariaLabel, className, rowsId, rowsPerPage, countLabel, ...rest }: PaginationProps): react.JSX.Element;

type FooterSocialPlatform = 'facebook' | 'x' | 'instagram' | 'linkedin' | 'youtube';
type FooterSocialLink = {
    platform: FooterSocialPlatform;
    href: string;
    label: string;
};
type FooterNavLink = {
    href: string;
    label: string;
};
type FooterNavGroup = {
    heading: string;
    links: readonly FooterNavLink[];
};
type FooterLegalLink = {
    type: 'link';
    href: string;
    label: string;
} | {
    type: 'cookie-settings';
    label: string;
};
type FooterOrganisation = {
    href: string;
    logoSrc: string;
    logoWidth?: number;
    logoHeight?: number;
    namePrefix?: string;
    name: string;
};
type FooterParentMinistry = {
    href: string;
    label: string;
};
type FooterContact = {
    email: string;
    phone: {
        href: string;
        label: string;
    };
    address: {
        region: string;
        lines: ReactNode;
    };
};
type FooterData = {
    organisation: FooterOrganisation;
    groups?: readonly FooterNavGroup[];
    contact?: FooterContact;
    social?: readonly FooterSocialLink[];
    legal: readonly FooterLegalLink[];
    copyright: string;
    parentMinistry?: FooterParentMinistry;
};

type FooterLayout = 'columns' | 'split' | 'compact' | 'two-tone';
/** Inner container width from core footer spec `size`. Omit for full width. */
type FooterSize = 'lg' | 'xl' | '2xl';
type FooterProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
    layout?: FooterLayout;
    /** Footer content. Without data only the landmark shell is rendered. */
    data?: FooterData;
    /** Inner container width (core `size`): lg 1024px, xl 1280px, 2xl 1536px. Omit for full width. */
    size?: FooterSize;
    /** Optional max-width for inner content (e.g. `'1280px'`, `'100%'`, or `1280`). Overrides `size`. */
    width?: string | number;
};
/**
 * NDS Footer — layouts for columns, split, compact, and two-tone.
 * Supply `data` for identity, links, contact, social, legal, and copyright.
 */
declare function Footer({ layout, data, size, width, className, style, ...rest }: FooterProps): react.JSX.Element;

declare const LOCKUP_COAT_OF_ARMS_SRC = "/images/coat-of-arms.png";
declare const LOCKUP_COAT_OF_ARMS_WIDTH = 66;
declare const LOCKUP_COAT_OF_ARMS_HEIGHT = 56;
type LockupType = 'ministry' | 'agency' | 'logo-with-name' | 'seal-name' | 'government-service';
type LockupSize = 'desktop' | 'mobile';
type LockupProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    type: LockupType;
    name: string;
    homeLabel: string;
    href?: string;
    size?: LockupSize;
    coatOfArmsSrc?: string;
    logoSrc?: string;
    logoAlt?: string;
    sealSrc?: string;
    className?: string;
};
/**
 * NDS Lockup — organisation identity (coat of arms or logo + name). Matches `lockup.html`.
 */
declare function Lockup({ type, name, homeLabel, href, size, coatOfArmsSrc, logoSrc, logoAlt, sealSrc, className, ...rest }: LockupProps): react.JSX.Element;

/** Organisation data for the masthead's home link. */
type HeaderOrganisation = Pick<LockupProps, 'type' | 'name' | 'href' | 'size' | 'coatOfArmsSrc' | 'logoSrc' | 'logoAlt' | 'sealSrc'> & {
    homeLabel?: string;
};
/** A link inside a desktop primary-nav sub-menu — matches core header `navigation` items. */
type HeaderSubMenuLink = {
    label: string;
    href: string;
    /** Rich sub-menus — maps to `nds-primary-nav__submenu-description`. */
    description?: string;
};
/** List or rich sub-menu panel on a top-level nav item (desktop). */
type HeaderSubMenu = {
    type: 'list' | 'rich';
    /** Rich sub-menus — maps to `nds-primary-nav__submenu-heading`. */
    heading?: string;
    links: HeaderSubMenuLink[];
    /** `aria-controls` target; auto-generated from the item label when omitted. */
    id?: string;
};
/** Top-level primary navigation item — aligns with core header spec `navigation` array. */
type HeaderNavigationItem = {
    label: string;
    /** Omitted when the item is a sub-menu trigger only (desktop). */
    href?: string;
    current?: boolean;
    subMenu?: HeaderSubMenu;
};

type HeaderDevice = 'desktop' | 'mobile';
type HeaderMobileMenu = 'drill-down' | 'dropdown';
type HeaderProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'> & {
    device?: HeaderDevice;
    loading?: boolean;
    mobileMenu?: HeaderMobileMenu;
    lockup?: ReactNode;
    /** Renders the standard Lockup when no custom lockup is supplied. */
    organisation?: HeaderOrganisation;
    search?: ReactNode;
    navigation?: ReactNode;
    /**
     * Top-level sections — matches core header spec `navigation`.
     * Used when `navigationHtml` and `navigation` are omitted.
     */
    navigationItems?: HeaderNavigationItem[];
    /** Pre-rendered primary nav markup (contract snapshots and CMS exports). Highest precedence. */
    navigationHtml?: string;
    reportGov?: ReactNode;
    /** When `reportGov` is omitted, renders the default ReportGov button. */
    showReportGov?: boolean;
    reportGovHref?: string;
    navTools?: ReactNode;
    /** When `search` is omitted on desktop, renders the default identity-row search field. */
    showSearch?: boolean;
    /** Controlled mobile menu open state (with `navigationItems` or `HeaderNavigationMobile`). */
    menuOpen?: boolean;
    onMenuOpenChange?: (open: boolean) => void;
    defaultMenuOpen?: boolean;
    className?: string;
};
/**
 * NDS site masthead — matches `header.html`.
 *
 * **Navigation:** `navigationHtml` → `navigation` slot → `navigationItems`.
 * **Search:** `search` slot → `showSearch` (desktop field; mobile search button in `navTools`).
 * **ReportGov:** `reportGov` slot → `showReportGov`.
 *
 * Prefer `navigationItems` for app-owned nav. Use `navigationHtml` for CMS or frozen snapshots.
 * Mobile `navigationItems` with sub-menus flatten to a link list; drill-down section panels are a future enhancement.
 */
declare function Header({ device, loading, mobileMenu, lockup, organisation, search, navigation, navigationItems, navigationHtml, reportGov, showReportGov, reportGovHref, navTools, showSearch, menuOpen, onMenuOpenChange, defaultMenuOpen, className, ...rest }: HeaderProps): react.JSX.Element;

declare const DEFAULT_REPORT_GOV_HREF = "https://reportgov.ng/";
/** Default desktop site search in the identity row — header spec `searchHtml`. */
declare function HeaderDefaultSiteSearch(): ReactNode;
/** Default ReportGov control in the nav row — header spec `reportGovHtml`. */
declare function HeaderDefaultReportGov({ href, }?: {
    href?: string;
}): ReactNode;

/** @deprecated Use `HeaderNavigationItem` — kept as a stable export name. */
type HeaderNavItem = HeaderNavigationItem;
type HeaderNavigationDesktopProps = {
    items: HeaderNavigationItem[];
    className?: string;
};
/** Primary navigation list for `Header` on desktop — matches header spec desktop `navigationHtml`. */
declare function HeaderNavigationDesktop({ items, className }: HeaderNavigationDesktopProps): react.JSX.Element;
type HeaderNavigationMobileProps = {
    items: HeaderNavigationItem[];
    mobileMenu?: HeaderMobileMenu;
    menuId?: string;
    defaultMenuOpen?: boolean;
    menuOpen?: boolean;
    onMenuOpenChange?: (open: boolean) => void;
};
/**
 * Mobile menu for `Header` when `device="mobile"`.
 * Closed: header spec (`menu-trigger` + hidden `list--mobile`). Open: NDS mobile overlay panel.
 */
declare function HeaderNavigationMobile({ items, mobileMenu, menuId, defaultMenuOpen, menuOpen: menuOpenProp, onMenuOpenChange, }: HeaderNavigationMobileProps): ReactNode;
type HeaderSearchTriggerProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children' | 'type'> & {
    className?: string;
};
/** Mobile header search control — matches header spec `navToolsHtml` on mobile. */
declare function HeaderSearchTrigger({ className, ...rest }: HeaderSearchTriggerProps): react.JSX.Element;

type TabItem = {
    label: string;
    content: ReactNode;
};

type TabsVariant = 'default' | 'more' | 'stacked';
type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    idPrefix: string;
    label: string;
    variant?: TabsVariant;
    /** Tab labels and panel content. Defaults to an empty tablist. */
    tabs?: readonly TabItem[];
    /** Open tab index (0-based). Defaults to 0. */
    selectedIndex?: number;
};
/**
 * NDS Tabs — tablist, panels, and optional More menu.
 * Supply `tabs` for panel content; without tabs only chrome is rendered.
 */
declare function Tabs({ idPrefix, label, variant, tabs, selectedIndex, className, ...rest }: TabsProps): react.JSX.Element;

type ErrorSummaryItem = {
    href: string;
    text: ReactNode;
};
type ErrorSummaryProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'> & {
    title?: ReactNode;
    errors: ErrorSummaryItem[];
    className?: string;
};
/**
 * NDS Error summary — matches core `error-summary.html` contract.
 */
declare const ErrorSummary: react.ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLDivElement>, "children" | "className"> & {
    title?: ReactNode;
    errors: ErrorSummaryItem[];
    className?: string;
} & react.RefAttributes<HTMLDivElement>>;

type CookieBannerPlacement = 'bottom-right' | 'bottom-left';
type CookieBannerProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'> & {
    title?: ReactNode;
    titleId?: string;
    messageLead?: ReactNode;
    privacyHref: string;
    privacyLinkText?: ReactNode;
    messageTail?: ReactNode;
    acceptLabel?: ReactNode;
    rejectLabel?: ReactNode;
    placement?: CookieBannerPlacement;
    onAccept?: () => void;
    onReject?: () => void;
    className?: string;
};
/**
 * NDS Cookie banner — matches core `cookie-banner.html` contract.
 * Supply title, message, and button labels; `privacyHref` is the only required prop.
 */
declare const CookieBanner: react.ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLElement>, "children" | "className"> & {
    title?: ReactNode;
    titleId?: string;
    messageLead?: ReactNode;
    privacyHref: string;
    privacyLinkText?: ReactNode;
    messageTail?: ReactNode;
    acceptLabel?: ReactNode;
    rejectLabel?: ReactNode;
    placement?: CookieBannerPlacement;
    onAccept?: () => void;
    onReject?: () => void;
    className?: string;
} & react.RefAttributes<HTMLElement>>;

type ToastState = 'info' | 'success' | 'warning' | 'error';
type ToastProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'title'> & {
    state?: ToastState;
    title?: ReactNode;
    message: ReactNode;
    closeLabel?: string;
    onClose?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
    className?: string;
};
/**
 * NDS Toast — matches core `toast.html` contract.
 */
declare const Toast: react.ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLDivElement>, "children" | "className" | "title"> & {
    state?: ToastState;
    title?: ReactNode;
    message: ReactNode;
    closeLabel?: string;
    onClose?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    className?: string;
} & react.RefAttributes<HTMLDivElement>>;

type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6;
type AccordionProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'> & {
    title: ReactNode;
    content: ReactNode;
    open?: boolean;
    headingLevel?: AccordionHeadingLevel;
    triggerId: string;
    panelId: string;
    className?: string;
};
/**
 * NDS Accordion — matches core `accordion.html` contract (single item).
 */
declare const Accordion: react.ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLDivElement>, "children" | "className"> & {
    title: ReactNode;
    content: ReactNode;
    open?: boolean;
    headingLevel?: AccordionHeadingLevel;
    triggerId: string;
    panelId: string;
    className?: string;
} & react.RefAttributes<HTMLDivElement>>;

type CardDirection = 'vertical' | 'horizontal';
type CardSize = 'small' | 'large';
type CardPadding = 'padded' | 'full-bleed';
type CardHeadingLevel = 2 | 3 | 4 | 5 | 6;
type CardImageRatio = '1:1' | '3:4' | '4:3' | '4:5' | '5:4' | '9:16' | '16:9';
type CardProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'> & {
    href?: string;
    title?: ReactNode;
    body: ReactNode;
    caption?: ReactNode;
    imageSrc?: string;
    imageAlt?: string;
    /** Matches core `image.ratio`; `4:3` is the default media box. */
    imageRatio?: CardImageRatio;
    direction?: CardDirection;
    size?: CardSize;
    padding?: CardPadding;
    headingLevel?: CardHeadingLevel;
    actions?: ReactNode;
    className?: string;
};
/**
 * NDS Card — matches core `card.html` contract.
 * Pass `href` for clickable cards; omit for static cards with optional `actions`.
 */
declare function Card({ href, title, body, caption, imageSrc, imageAlt, imageRatio, direction, size, padding, headingLevel, actions, className, ...rest }: CardProps): react.JSX.Element;

type BannerType = 'site-wide' | 'official';
type BannerProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'> & {
    /** Core spec attribute `type` — site-wide announcements or official site marking. */
    type?: BannerType;
    message?: ReactNode;
    linkHref?: string;
    linkText?: ReactNode;
    short?: boolean;
    knowHref?: string;
    knowText?: ReactNode;
    phoneHref?: string;
    phoneText?: ReactNode;
    emailHref?: string;
    emailText?: ReactNode;
    dismissLabel?: string;
    className?: string;
};
/**
 * NDS Banner — matches core `banner.html` contract.
 */
declare const Banner: react.ForwardRefExoticComponent<Omit<HTMLAttributes<HTMLElement>, "children" | "className"> & {
    /** Core spec attribute `type` — site-wide announcements or official site marking. */
    type?: BannerType;
    message?: ReactNode;
    linkHref?: string;
    linkText?: ReactNode;
    short?: boolean;
    knowHref?: string;
    knowText?: ReactNode;
    phoneHref?: string;
    phoneText?: ReactNode;
    emailHref?: string;
    emailText?: ReactNode;
    dismissLabel?: string;
    className?: string;
} & react.RefAttributes<HTMLElement>>;

type DateInputMode = 'typed' | 'picker';
type DateInputPart = 'day' | 'month' | 'year';
type DateInputProps = {
    mode?: DateInputMode;
    legend: ReactNode;
    hint: ReactNode;
    fieldId: string;
    hintId: string;
    required?: boolean;
    disabled?: boolean;
    errorMessage?: ReactNode;
    errorId?: string;
    dayId?: string;
    monthId?: string;
    yearId?: string;
    dayName?: string;
    monthName?: string;
    yearName?: string;
    dayValue?: string;
    monthValue?: string;
    yearValue?: string;
    activePart?: DateInputPart;
    invalidDay?: boolean;
    invalidMonth?: boolean;
    invalidYear?: boolean;
    inputId?: string;
    inputName?: string;
    pickerValue?: string;
    pickerPlaceholder?: string;
    calendarLabel?: string;
    pickerFocus?: boolean;
    className?: string;
};
/**
 * NDS Date input — matches core `date-input.html` contract.
 */
declare const DateInput: react.ForwardRefExoticComponent<DateInputProps & react.RefAttributes<HTMLDivElement | HTMLFieldSetElement>>;

type FileUploadState = 'empty' | 'selected' | 'error';
type FileUploadProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'id' | 'type' | 'name'> & {
    label: ReactNode;
    inputId: string;
    name: string;
    accept?: string;
    hint: ReactNode;
    hintId: string;
    required?: boolean;
    disabled?: boolean;
    multiple?: boolean;
    state?: FileUploadState;
    fileName?: ReactNode;
    fileDetails?: ReactNode;
    errorMessage?: ReactNode;
    errorId?: string;
    liveRegionId?: string;
    chooseLabel?: ReactNode;
    changeLabel?: ReactNode;
    removeLabel?: string;
    emptyText?: ReactNode;
    dropHint?: ReactNode;
    className?: string;
};
/**
 * NDS File upload — matches core `file-upload.html` contract.
 */
declare const FileUpload: react.ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "name" | "type" | "id"> & {
    label: ReactNode;
    inputId: string;
    name: string;
    accept?: string;
    hint: ReactNode;
    hintId: string;
    required?: boolean;
    disabled?: boolean;
    multiple?: boolean;
    state?: FileUploadState;
    fileName?: ReactNode;
    fileDetails?: ReactNode;
    errorMessage?: ReactNode;
    errorId?: string;
    liveRegionId?: string;
    chooseLabel?: ReactNode;
    changeLabel?: ReactNode;
    removeLabel?: string;
    emptyText?: ReactNode;
    dropHint?: ReactNode;
    className?: string;
} & react.RefAttributes<HTMLInputElement>>;

type ContactLink = {
    href: string;
    label: string;
};
type ContactAddressEntry = {
    region: string;
    lines: ReactNode;
};
type ContactBlockContent = {
    email?: ContactLink;
    phones?: readonly ContactLink[];
    addressLabel?: string;
    addresses?: readonly ContactAddressEntry[];
    openingHours?: ReactNode;
};

type ContactBlockType = 'full' | 'compact' | 'multi-phone';
type ContactBlockProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'content'> & {
    heading?: string;
    type?: ContactBlockType;
    /** Contact details. Defaults to an empty contact block (heading only). */
    contact?: ContactBlockContent;
    className?: string;
};
/**
 * NDS Contact block — email, phone, address and opening hours.
 * Supply `contact` for contact details; without contact only the heading is rendered.
 */
declare function ContactBlock({ heading, type, contact, className, ...rest }: ContactBlockProps): react.JSX.Element;

type DataTableRow = {
    office: string;
    state: string;
    applications: string;
    approved: string;
    averageWait: string;
};

type DataTableVariant = 'default' | 'sortable';
type DataTableProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'> & {
    caption: string;
    captionId: string;
    variant?: DataTableVariant;
    /** Table body rows. Defaults to an empty table. */
    rows?: readonly DataTableRow[];
    className?: string;
};
/**
 * NDS Data table — caption, column headers, and optional sortable behaviour.
 * Supply `rows` for body content; without rows the table renders empty.
 */
declare function DataTable({ caption, captionId, variant, rows, className, ...rest }: DataTableProps): react.JSX.Element;

type VideoEmbedDevice = 'desktop' | 'mobile';
type VideoEmbedProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'> & {
    title: ReactNode;
    description?: ReactNode;
    device?: VideoEmbedDevice;
    posterUrl?: string;
    videoSrc?: string;
    captionsSrc?: string;
    className?: string;
};
/**
 * NDS Video embed — matches core `video-embed.html` contract.
 */
declare function VideoEmbed({ title, description, device, posterUrl, videoSrc, captionsSrc, className, ...rest }: VideoEmbedProps): react.JSX.Element;

type KeyFiguresAlign = 'center' | 'left';
type KeyFiguresProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'> & {
    align?: KeyFiguresAlign;
    divider?: boolean;
    countUp?: boolean;
    mobileFour?: boolean;
    /** Figure list items (`<li class="nds-key-figures__item">…</li>`). */
    items?: ReactNode;
    /** Optional source line below the figures. */
    source?: ReactNode;
    className?: string;
};
/**
 * NDS Key figures — matches core `key-figures.html` contract.
 */
declare function KeyFigures({ align, divider, countUp, mobileFour, items, source, className, ...rest }: KeyFiguresProps): react.JSX.Element;

type ModalType = 'dialog' | 'alert';
type ModalProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'> & {
    type?: ModalType;
    mobile?: boolean;
    open?: boolean;
    titleRow?: ReactNode;
    titleless?: boolean;
    body: ReactNode;
    footerActions?: ReactNode;
    dialogLabelledBy?: string;
    ariaLabel?: string;
    closeLabel?: string;
    className?: string;
};
/**
 * NDS Modal — matches core `modal.html` contract (open dialog snapshot).
 */
declare function Modal({ type, mobile, open, titleRow, titleless, body, footerActions, dialogLabelledBy, ariaLabel, closeLabel, className, ...rest }: ModalProps): react.JSX.Element;

type StepperLayout = 'inline' | 'stacked' | 'vertical' | 'compact';
type StepperProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'> & {
    layout: StepperLayout;
    label: string;
    explainer?: boolean;
    /** Compact layout only: CSS value for `--nds-stepper-progress` (0–1). */
    progress?: number;
    statusText?: ReactNode;
    currentLabel?: ReactNode;
    steps?: ReactNode;
    className?: string;
};
/**
 * NDS Stepper — matches core `stepper.html` contract.
 */
declare function Stepper({ layout, label, explainer, progress, statusText, currentLabel, steps, className, ...rest }: StepperProps): react.JSX.Element;

/** Pagination previous affordance; path matches core `arrow-left` icon. */
declare function ArrowLeft({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Trailing arrow used by Button; path matches core `arrow-right` icon. */
declare function ArrowRight(props: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Date picker calendar button; path matches core `calendar` icon. */
declare function Calendar({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Select chevron; path matches core `caret` icon. */
declare function Caret({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Chosen option check; path from core `packages/icons/src/check.svg`. */
declare function Check({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Clock icon shell for contact blocks; path matches core `clock` icon. */
declare function Clock({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Clear/close affordance; path matches core `close` icon. */
declare function Close({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Validation error icon; path matches core `error` icon. */
declare function ErrorIcon({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Inline exclamation mark; matches core error-summary / toast error icon shell. */
declare function Exclamation({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** External link icon shell for map embed directions. */
declare function ExternalLink({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** File upload selected-file icon shell. */
declare function FileIcon({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Language switcher globe; path from core `packages/icons/src/globe.svg`. */
declare function Globe({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Mail icon shell for contact blocks; path matches core `mail` icon. */
declare function Mail({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Map pin icon shell; path matches core 1.0.0 `map-pin` icon (20×20 viewBox). */
declare function MapPin(props: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Accordion open-state icon shell. */
declare function Minus({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Phone icon shell for contact blocks; path matches core `phone` icon. */
declare function Phone({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Accordion closed-state icon shell. */
declare function Plus({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Search affordance; path matches core `search` icon. */
declare function Search({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Official banner shield-with-check; path matches core `shield-check` in the icon sprite. */
declare function ShieldCheck({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Unsorted column header icon; paths from core `packages/icons/src/sort-both.svg`. */
declare function SortBoth({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Sorted descending column header icon; paths from core `packages/icons/src/sort-desc.svg`. */
declare function SortDesc({ className, ...props }: SVGProps<SVGSVGElement>): react.JSX.Element;

/** Footer social icon; path matches core `social-facebook`. */
declare function SocialFacebook(props: SVGProps<SVGSVGElement>): react.JSX.Element;
declare function SocialX(props: SVGProps<SVGSVGElement>): react.JSX.Element;
declare function SocialInstagram(props: SVGProps<SVGSVGElement>): react.JSX.Element;
declare function SocialLinkedIn(props: SVGProps<SVGSVGElement>): react.JSX.Element;
declare function SocialYouTube(props: SVGProps<SVGSVGElement>): react.JSX.Element;

type StatusProps = SVGProps<SVGSVGElement>;
declare function ToastInfoIcon(props: StatusProps): react.JSX.Element;
declare function ToastSuccessIcon(props: StatusProps): react.JSX.Element;
declare function ToastWarningIcon(props: StatusProps): react.JSX.Element;

export { Accordion, type AccordionHeadingLevel, type AccordionProps, Alert, type AlertLayout, type AlertProps, type AlertStatus, ArrowLeft, ArrowRight, Badge, type BadgeProps, type BadgeType, type BadgeVariant, Banner, type BannerProps, type BannerType, Breadcrumb, type BreadcrumbItem, type BreadcrumbProps, Button, type ButtonProps, type ButtonSize, type ButtonVariant, Calendar, Card, type CardDirection, type CardHeadingLevel, type CardImageRatio, type CardPadding, type CardProps, type CardSize, Caret, Check, Checkbox, CheckboxGroup, type CheckboxGroupProps, type CheckboxProps, Clock, Close, ComboBox, type ComboBoxOption, type ComboBoxProps, type ComboBoxState, ContactBlock, type ContactBlockContent, type ContactBlockProps, type ContactBlockType, CookieBanner, type CookieBannerPlacement, type CookieBannerProps, DEFAULT_REPORT_GOV_HREF, DataTable, type DataTableProps, type DataTableRow, type DataTableVariant, DateInput, type DateInputMode, type DateInputPart, type DateInputProps, ErrorIcon, ErrorSummary, type ErrorSummaryItem, type ErrorSummaryProps, Exclamation, ExternalLink, FileIcon, FileUpload, type FileUploadProps, type FileUploadState, Footer, type FooterData, type FooterLayout, type FooterOrganisation, type FooterProps, type FooterSocialLink, Globe, Header, HeaderDefaultReportGov, HeaderDefaultSiteSearch, type HeaderDevice, type HeaderMobileMenu, type HeaderNavItem, HeaderNavigationDesktop, type HeaderNavigationDesktopProps, type HeaderNavigationItem, HeaderNavigationMobile, type HeaderNavigationMobileProps, type HeaderOrganisation, type HeaderProps, HeaderSearchTrigger, type HeaderSearchTriggerProps, type HeaderSubMenu, type HeaderSubMenuLink, InputGroup, type InputGroupDirection, type InputGroupProps, KeyFigures, type KeyFiguresAlign, type KeyFiguresProps, LOCKUP_COAT_OF_ARMS_HEIGHT, LOCKUP_COAT_OF_ARMS_SRC, LOCKUP_COAT_OF_ARMS_WIDTH, LanguageSwitcher, type LanguageSwitcherLanguage, type LanguageSwitcherProps, type LanguageSwitcherSize, Link, type LinkProps, type LinkSize, Lockup, type LockupProps, type LockupSize, type LockupType, Mail, MapPin, Minus, Modal, type ModalProps, type ModalType, Pagination, type PaginationProps, type PaginationType, Phone, Plus, Radio, RadioGroup, type RadioGroupProps, type RadioProps, Search, SearchField, type SearchFieldProps, type SearchFieldState, Select, SelectDropdown, type SelectDropdownOption, type SelectDropdownProps, type SelectProps, ShieldCheck, SocialFacebook, SocialInstagram, SocialLinkedIn, SocialX, SocialYouTube, SortBoth, SortDesc, Stepper, type StepperLayout, type StepperProps, type TabItem, Tabs, type TabsProps, type TabsVariant, TextInput, type TextInputFieldType, type TextInputProps, type TextInputType, Textarea, type TextareaProps, Toast, ToastInfoIcon, type ToastProps, type ToastState, ToastSuccessIcon, ToastWarningIcon, Toggle, type ToggleProps, VideoEmbed, type VideoEmbedDevice, type VideoEmbedProps };
```
