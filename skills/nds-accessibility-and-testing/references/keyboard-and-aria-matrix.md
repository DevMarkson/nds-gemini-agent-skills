# Accessibility & Keyboard Matrix Across All NDS Components

## _form-field-docs
Every visible relationship has one in code too, so screen reader users don’t lose it.

 Keyboard interaction for form fields | Key | What it does |
| Tab | Moves to the field. Labels and legends aren’t Tab stops. |
| Shift + Tab | Moves back. |
| Click a label | Moves focus to its field, or ticks a checkbox or radio. |
-  The label’s for matches the input’s id, and its visible text is the accessible name (WCAG 1.3.1, 2.5.3).
-  The hint and error are linked with aria-describedby (WCAG 1.3.1, 3.3.2).
-  Errors start with a hidden “Error:”, set aria-invalid, and use an icon and text (WCAG 3.3.1, 1.4.1).
-  The * is hidden from screen readers; the input has the required attribute (WCAG 3.3.2).
-  Label and hint 6.6:1, error 4.9:1, legend 17.6:1 (WCAG 1.4.3).

## accordion
The header is a button that says whether its panel is open. Colour and icon are never the only
signal.

 Keyboard interaction for accordions | Key | What it does |
| Tab | Moves to the next header. Links in open panels are reached in reading order. |
| Shift+Tab | Moves back. |
| Enter or Space | Opens or closes the panel. |
-  The header is a button inside a heading, with aria-expanded and aria-controls (WCAG 4.1.2, 1.3.1).
-  Closed panels use hidden, so their content is skipped until opened (WCAG 1.3.2).
-  The state is in aria-expanded, not only the plus or minus icon (WCAG 1.4.1).
-  The 3px focus ring is 4.5:1 and stays on the header after toggling (WCAG 2.4.7, 1.4.11).
-  The header is 48px tall, above the 24px minimum (WCAG 2.5.8).

## alert
People have to notice an alert, so the status is in the words, never only in the colour.

 Keyboard interaction for alerts | Key | What it does |
| Tab | Reaches the link in the alert, in reading order. The alert itself isn’t a Tab stop. |
| Shift + Tab | Moves back. |
| Enter | Follows the link. |
-  The status is in the words: the title or a hidden status word (WCAG 1.4.1).
-  Alerts added after the page loads are announced with role="alert" or role="status" (WCAG 4.1.3).
-  After a failed submit, focus moves to the alert so people land on the list of problems.
-  Text on every status background is 15.9:1 or more (WCAG 1.4.3).
-  Every status strip is 3:1 or more against the page (WCAG 1.4.11), and it is never the only cue.

## badge
Badges are mostly text. Only dismissible badges are interactive controls.

 Keyboard interaction for dismissible badges | Key | What it does |
| Tab | Moves to the remove button on a dismissible badge. Standard and numeric badges aren’t focusable. |
| Shift + Tab | Moves back. |
| Enter or Space | Removes the badge. Focus moves to the next badge, or to the filter area if it was the last. |
-  Standard and numeric badges are plain text, with no role (WCAG 1.3.1).
-  The remove button is labelled with what it removes, like “Remove Lagos filter” (WCAG 4.1.2, 2.4.6).
-  The label always says the status, so colour is never the only signal (WCAG 1.4.1).
-  Labels are 4.65:1 to 6.41:1 on their fills (WCAG 1.4.3).
-  The close icon sits in a 24px target, the minimum size (WCAG 2.5.8).

## banner
The site-wide banner is a labelled region at the top of the page. It never takes focus on load, and
it scrolls away with the page so it does not cover content. Keyboard users reach the link and dismiss
control after the skip link; screen readers hear the region name and dismiss label.

 Keyboard interaction for the banner | Key | What it does |
| Tab | Moves to the link, then the dismiss button, after the skip link. |
| Shift + Tab | Moves back. |
| Enter or Space | Follows the link or activates dismiss. |
-  Site-wide: section with aria-label="Site announcement"; dismiss is labelled “Dismiss announcement” (WCAG 4.1.2).
-  Don’t use role="alert" on load. Use role="status" only if the banner appears while someone is already on the page (WCAG 4.1.3).
-  The banner region never takes focus (WCAG 2.4.11). It is not sticky.
-  Message and link on Naija Green are 5.83:1 (WCAG 1.4.3). Links are underlined (WCAG 1.4.1).
-  Dismiss target is 32px (WCAG 2.5.8). The focus ring on green is to be fixed; until then, use a white outline on green.

## breadcrumb
The breadcrumb is a named navigation landmark with an ordered list, so screen readers say how deep the page is.

 Keyboard interaction for the breadcrumb | Key | What it does |
| Tab | Moves through the links and the … button, left to right. The current page and separators are skipped. |
| Shift + Tab | Moves back. |
| Enter | Follows a link. On …, shows the hidden levels and moves focus to the first one. |
-  <nav aria-label="Breadcrumb"> names the landmark, so it isn’t confused with the main menu (WCAG 1.3.1, 2.4.8).
-  The current page has aria-current="page" and is not a link (WCAG 1.3.1, 4.1.2).
-  The … button has aria-expanded and an accessible name, “Show all breadcrumb levels” (WCAG 4.1.2).
-  The current page isn’t marked by colour alone: it’s last, Medium weight and not a link (WCAG 1.4.1).
-  Links 6.6:1 and current page 17.6:1 on white. Focus ring on keyboard focus only (WCAG 1.4.3, 2.4.7).

## button
Built on a native ` ` element, so it works with keyboards, screen readers and browser defaults like submit on Enter in a form.

 Keyboard interaction for buttons | Key | What it does |
| Enter | Activates the button. |
| Space | Activates the button when it has focus. |
| Tab | Moves focus to the next control. |
-  Use a button for actions on the page and a link for going somewhere else, even when they look the same.
-  Button text passes WCAG 2.2 AA contrast: 5.8:1 on primary, 14.3:1 on secondary and 16.3:1 on tertiary.
-  Keyboard focus shows a visible ring. border/focus is 4.5:1 on the page.
-  The smallest button is 32px high, above the 24px minimum target size (WCAG 2.5.8).

## card
A clickable card is one link, named by its title. On a static card, people reach each action in turn with the keyboard.

 Keyboard interaction for cards | Key | What it does |
| Tab | Moves to the card’s link (clickable) or to each of its actions (static). |
| Shift + Tab | Moves back. |
| Enter | Follows the link, or activates the button. |
-  A clickable card has one link, named by its title, so screen readers don’t read the whole card as the link (WCAG 2.4.4).
-  There are no buttons or links inside a clickable card (WCAG 4.1.2).
-  Images have alt text, or alt="" when they are decorative (WCAG 1.1.1).
-  Hover isn’t the only cue: the title underlines, and focus shows a 3px ring (WCAG 1.4.1, 2.4.7).
-  Title 17.6:1; caption and body 6.6:1 on surface/canvas (WCAG 1.4.3).

## checkbox
Real checkbox inputs with labels, grouped in a fieldset with a legend.

 Keyboard interaction for checkboxes | Key | What it does |
| Tab | Moves to each checkbox in turn. Labels and legends aren’t Tab stops. |
| Shift + Tab | Moves back. |
| Space | Ticks or unticks the checkbox. |
-  Each checkbox has a <label for>, and the whole label is clickable (WCAG 1.3.1, 2.5.8).
-  The group is a fieldset with a legend; the hint and error are linked with aria-describedby (WCAG 1.3.1, 3.3.2).
-  Errors use an icon and text, never only a red border (WCAG 1.4.1, 3.3.1).
-  The border is 4.2:1 and the checked fill 5.9:1 (WCAG 1.4.11).
-  Active shows a 2px border/dark border, 14.3:1 (WCAG 2.4.7).

## combo-box
Follows the WAI-ARIA combobox pattern, so screen readers announce the field, the list and how many
matches there are.

 Keyboard interaction for Combo box | Key | What it does |
| ↓ ↑ | Moves through the options. |
| Enter | Chooses the option the keyboard is on. |
| Esc | Closes the list and keeps what was typed. |
| Tab | Closes the list and moves on. |
-  The number of matches is announced with aria-live (WCAG 4.1.3).
-  The option the keyboard is on has a 2px border, not just a fill (WCAG 1.4.11, 2.4.7).
-  Selected shows a check and bold text, not colour alone (WCAG 1.4.1).
-  The list closes on Esc, Tab or a click outside (WCAG 1.4.13).
-  Options are 40px tall, above the 24px minimum target (WCAG 2.5.8).

## contact-block
Meaning never relies on colour alone: links are underlined, and each line is named by its label, or
by hidden label text in Compact.

 Keyboard interaction for contact links | Key | What it does |
| Tab | Email, then phone, in the order shown. Address and hours are read but not focusable. |
| Shift + Tab | Moves back. |
| Enter or Space | Opens the mail app on email. On a phone, a number starts the call. |
-  The block is an <address> element so screen readers read it as contact text (WCAG 1.3.1).
-  Links show the address or phone number itself so they make sense out of context (WCAG 2.4.4).
-  Icons are decorative with aria-hidden. Labels carry the meaning (WCAG 1.1.1).
-  Compact keeps labels as visually hidden text so each line is still named (WCAG 1.3.1).
-  Text contrast is 17.6:1. Label contrast is 6.6:1. Visited links are 6.6:1 (flagged on nds-link) (WCAG 1.4.3).

## cookie-banner
The banner has to be reachable without a mouse, and it must never trap anyone.

 Keyboard interaction for the cookie banner | Key | What it does |
| Tab | Moves to the Privacy Policy link, then Accept, then Reject, then on into the page. |
| Shift + Tab | Moves back. |
| Enter or Space | On a button, records the choice and closes the banner. Enter on the link opens the policy. |
-  It is a labelled region, not a modal: no aria-modal and no focus trap (WCAG 2.1.2).
-  It never hides the field, link or button someone is using (WCAG 2.4.11).
-  Focus doesn’t move when the banner appears. After a choice, it goes to the next sensible element (WCAG 2.4.3).
-  Accept and Reject are real buttons with the same weight in code (WCAG 4.1.2).
-  Title 17.6:1, message 6.6:1, link 5.6:1 and strip 5.9:1 on the banner (WCAG 1.4.3, 1.4.11).

## data-table
A reading table, not a widget. Screen readers announce the row and column header with every value.

 Keyboard interaction for sortable tables | Key | What it does |
| Tab | Moves through sortable header buttons, left to right. Cells are never focusable. |
| Shift + Tab | Moves back. |
| Enter or Space | On a header, sorts that column, or reverses it. |
-  Use a native table with caption; don’t use role="grid" (WCAG 1.3.1).
-  Column headers use th scope="col"; row names use th scope="row" (WCAG 1.3.1).
-  The sorted column has aria-sort; icons differ by shape, not only colour (WCAG 1.4.1).
-  Announce sort changes with a polite live region (WCAG 4.1.3).
-  The scroll region is focusable so keyboard users can scroll it (WCAG 2.1.1, 1.4.10).

## date-input
Meaning never relies on colour alone: an error has an icon and text, and the calendar uses bold
outlines and strikethroughs for unavailable days.

 Keyboard interaction for date input | Key | What it does |
| Tab | Day → Month → Year in the date input. Text box → calendar button in the picker. |
| Shift + Tab | Moves back. |
| Enter or Space | On the calendar button, opens the calendar with focus on the selected date or today. On a day, chooses it and closes the calendar. |
-  The date input uses a fieldset with a legend, and each box has its own label (WCAG 1.3.1, 3.3.2).
-  The calendar is a dialog; each day is a button named in full: “Wednesday 14 October 2026” (WCAG 4.1.2).
-  Arrows move by day or week, Page Up/Down move by month, and Esc closes the calendar (WCAG 2.1.1).
-  Errors use an icon and text; only boxes at fault get aria-invalid (WCAG 1.4.1, 3.3.1).
-  The calendar is never the only way in; people can always type the date.

## error-summary
After a failed submit, focus moves to the summary, so people hear the errors first.

 Keyboard interaction for the error summary | Key | What it does |
| Tab | Moves through the error links in order. |
| Shift + Tab | Moves back. |
| Enter | Follows the link and moves focus to the field. |
-  Focus moves to the summary after a failed submit, and the page title starts with “Error: ” (WCAG 3.3.1, 2.4.2).
-  role="alert" makes screen readers announce it (WCAG 4.1.3).
-  Each link goes to its field and uses the same words as the field’s error (WCAG 2.4.4, 3.3.3).
-  Errors use an icon, words, and a red border, never colour alone (WCAG 1.4.1).
-  Title 17.6:1; links and border 4.9:1 (WCAG 1.4.3, 1.4.11).

## faq
Each question is an accordion button inside a heading, so screen readers can list the questions and
open them one by one.

 Keyboard interaction for FAQ | Key | What it does |
| Tab | Moves between questions and tabs. |
| Enter / Space | Opens or closes the answer. |
| ← → | Moves between topic tabs. |
-  Questions are buttons inside headings, in page order (WCAG 1.3.1, 2.4.6).
-  Open or closed is announced with aria-expanded (WCAG 4.1.2).
-  The plus and minus icons are not the only sign: the answer shows or hides (WCAG 1.4.1).
-  Tabs follow the Tabs component, with arrow-key movement (WCAG 2.1.1).

## file-upload
Meaning never relies on colour alone: an error has an icon and text, and the chosen file is named in
words.

 Keyboard interaction for file upload | Key | What it does |
| Tab | Moves to Choose file (one tab stop), then to Remove once a file is chosen. |
| Shift + Tab | Moves back. |
| Enter or Space | Opens the file picker; on phones it offers camera, photos and files. On Remove, removes the file and moves focus back to Choose file. |
-  A real <input type="file"> with <label for>, described by the hint and the error (WCAG 1.3.1, 3.3.2).
-  The chosen file is announced politely: “national-id-card.pdf, PDF, 1.2MB selected” (WCAG 4.1.3).
-  Each Remove button names its file, like “Remove national-id-card.pdf” (WCAG 2.4.6, 4.1.2).
-  Errors use an icon and text, not colour alone, and the file name stays on screen (WCAG 1.4.1, 3.3.1).
-  Drag and drop is never the only way: the button always works (WCAG 2.5.7).

## footer
The footer is the contentinfo landmark. Every link is a 44px row, and nothing is hidden on mobile.

 Keyboard interaction for the footer | Key | What it does |
| Tab | Moves through the footer in reading order: identity, social, groups, contact, legal. |
| Shift + Tab | Moves back. |
| Enter | Follows a link. On Cookie settings, reopens the cookie banner. |
-  One <footer aria-label="Site footer"> per page, the contentinfo landmark (WCAG 1.3.1).
-  Links aren’t underlined, so each sits in a labelled list and has hover and focus states (WCAG 1.4.1, 2.4.7).
-  Social links have text names; their icons are aria-hidden (WCAG 1.1.1, 4.1.2).
-  Every link is a 44px row; social links are 44×44 (WCAG 2.5.8).
-  Links 17.2:1; headings and copyright 6.4:1 on surface/subtle (WCAG 1.4.3).

## header
Test these interactions after connecting the menu and search controls. Keyboard users should be
 able to reach every visible link and dismiss any panel they open.

 Keyboard interaction for the header | Key | What it does |
| Tab / Shift+Tab | Move between the home link, search and navigation controls in page order, skipping closed panels. |
| Enter | Follow a focused link or activate a focused button. |
| Space | Activate a focused button, such as a menu toggle. |
| Esc | Closes the open sub-menu or overlay and puts focus back on its button. |
-  Use one site-wide banner landmark with a <nav aria-label="Main"> for the primary menu.
-  Use aria-current="page" on the link to the current page and a visible indicator other than colour.
-  Match each menu toggle’s aria-controls to its panel ID. Update aria-expanded and the panel’s visibility together.
-  If a mobile panel is modal, keep focus inside until it closes. An inline dropdown must not trap focus.
-  Give the search field a label and give an icon-only search button an accessible name.
-  Set aria-busy="true" on the header while loading, hide decorative skeletons from screen readers and clear the busy state when ready.
-  The coat of arms is decorative (alt=""), because the home link already names the organisation. See Lockup for logos and seals.
-  Check target size and spacing for each link and button, including ReportGov when it is present.

## input-group
A `fieldset` and `legend` tell screen readers the fields belong to one question.

 Keyboard interaction for Input group | Key | What it does |
| Tab | Moves to the next field in the group. |
| Shift+Tab | Moves back to the previous field. |
-  The legend is read with each field, so people hear the question (WCAG 1.3.1).
-  Each field has its own visible label (WCAG 3.3.2).
-  Errors are linked to their field with aria-describedby (WCAG 3.3.1).
-  Autocomplete lets browsers fill in names (WCAG 1.3.5).

## key-figures
Everyone gets the final value, whether or not they see the count.

 Keyboard interaction for key figures | Key | What it does |
| Tab | Key figures are not interactive. No focus stop, no tabindex. Tab moves on to the next link or control. |
-  The figures are a list (`<ul>`), one `<li>` per figure, with the number and label together.
-  Each number exists twice: a hidden copy with the final value, and the animated copy with `aria-hidden="true"`.
-  There is no `aria-live`, `role="status"` or `role="timer"`. The count would be read out digit by digit.
-  Short values have a full hidden version: “36 + FCT” is read as “36 states plus the FCT”.
-  The count runs once, takes under 5 seconds and respects `prefers-reduced-motion` (WCAG 2.2.2, 2.3.3).
-  Number 17.6:1 and label 6.6:1 on surface/canvas. Dividers are decorative CSS borders.
-  At 200% and 400% zoom the desktop row switches to the mobile stack. Nothing is cut off.
-  If the tab is hidden mid-count, the final value shows at once.

## language-switcher
The switcher is a button that opens a list of links, one per language.

 Keyboard interaction for the language switcher | Key | What it does |
| Tab | Reaches the trigger. When open, moves through the language links; tabbing past the last link closes the menu. |
| Esc | Closes the menu and returns focus to the trigger. |
| Enter or Space | Opens and closes the menu. On a link, Enter goes to that language. |
-  The button’s name says the current language, like “Language: English” (WCAG 4.1.2).
-  Every option has lang and hreflang; the current one has aria-current (WCAG 3.1.2).
-  The language only changes on Enter or a click, never by moving through the list (WCAG 3.2.2).
-  Trigger 28px on desktop and 44px on mobile; options 40px (WCAG 2.5.8).
-  Focus ring 4.5:1 and never hidden; text 17.6:1; Selected also shows a check and medium text (WCAG 2.4.7, 1.4.1).

## link
Built on a real ` ` element, so it works with keyboards, screen readers and browser features like open in new tab.

 Keyboard interaction for links | Key | What it does |
| Enter | Follows the link. |
| Space | Does nothing. Space belongs to buttons and scrolls the page. |
| Tab | Moves focus to the next link or control. |
-  The underline stays in every state, so links aren’t shown by colour alone (WCAG 1.4.1).
-  Link text meets WCAG 2.2 AA contrast: 5.6:1 by default and 6.6:1 when visited.
-  Keyboard focus shows a ring in border/focus (4.5:1).
-  Standalone links have at least 24px of tap area, with space above and below (WCAG 2.5.8).
-  Link text says where it goes, or the sentence around it does (WCAG 2.4.4).

## lockup
The lockup is one link to the home page, named after the organisation.

 Keyboard interaction for the lockup | Key | What it does |
| Tab | Moves to the lockup link, the first link after the banner. |
| Enter | Follows the link to the home page. |
-  One link to the home page, named after the organisation, for example “Federal Ministry of Interior, home”.
-  The coat of arms is decorative (alt=""), and so is the seal in Seal + name, because the name is already written next to them.
-  For Logo with name and Government service, the name is only in the logo, so the logo’s alt text is the full official name, for example “Nigerian Postal Service”, not “NIPOST”.
-  The name is real text: 17.6:1 for the name and 6.5:1 for the prefix.
-  The coat of arms never spins, pulses or animates, including while the page loads.

## map-embed
The written address is the real content, so people who can’t use the map lose nothing.

 Keyboard interaction for Office location | Key | What it does |
| Tab | Moves past the map without getting stuck, then to the directions link. |
| Shift+Tab | Moves back. |
| Enter or Space | Enter on the directions link opens the directions in a new tab. |
-  The map frame has a title that names the place (WCAG 4.1.2).
-  Keyboard focus never gets stuck in the map (WCAG 2.1.2).
-  The provider’s map controls can’t be restyled; the address and directions link work without them, so no one depends on the map (WCAG 2.5.8 is met by the link).
-  The directions link says where it goes and that it opens in a new tab (WCAG 2.4.4).
-  The written address is always on the page, so the map is never the only way to find the place (WCAG 1.1.1).

## meet-the-leadership
The section has a heading, search on View all, and a list of linked cards. Keyboard users move from
search to each card in order.

 Keyboard interaction for Meet the leadership | Key | What it does |
| Tab | Search (View all), then each person card in order. |
| Shift + Tab | Moves back. |
| Enter or Space | Opens the focused person’s profile. |
-  Use a section with an h2 heading and a list of cards (WCAG 1.3.1).
-  Announce the result count in a live region while searching (WCAG 4.1.3).
-  Each card is one link; the person’s name is the accessible name (WCAG 2.4.4).
-  A pinned header must not hide the focused card (WCAG 2.4.11).
-  At 200% zoom the grid reflows to one column without horizontal scroll (WCAG 1.4.10).

## modal
Focus moves in when the modal opens. The page behind is inert until it closes.

 Keyboard interaction for modals | Key | What it does |
| Tab | Moves focus to the next control inside the panel. Wrap at the end. |
| Shift + Tab | Moves focus to the previous control. Wrap at the start. |
| Enter or Space | Activates the focused button. |
| Escape | Closes the modal. Always cancels — never confirms. |
-  When the modal opens, focus moves inside. When it closes, focus returns to what opened it.
-  While open, the page behind is inert: unreachable by keyboard, pointer, touch or screen readers.
-  With a visible title, link it with aria-labelledby. With title off, use aria-label on the dialog.
-  The dismiss control is a button with aria-label="Close". Every modal has one.
-  Dialogs do not close when people click the scrim. Alerts may close from the scrim when nothing is lost.
-  Every interactive control shows a visible focus ring. Never remove it.

## pagination
Pagination is a named navigation landmark. After a page change, focus moves to the result count or list heading, not the bottom of the new page.

 Keyboard interaction for pagination | Key | What it does |
| Tab | Moves through Previous, the page numbers and Next, left to right. The ellipsis is skipped. |
| Shift + Tab | Moves back. |
| Enter | Goes to that page. Focus moves to the result count or list heading. |
-  <nav aria-label="Pagination"> after the list. A second pager on the same page gets a different label (WCAG 1.3.1, 2.4.1).
-  The current page has aria-current="page" and is filled and heavier, not only a colour change (WCAG 1.4.1, 4.1.2).
-  Each link has a name, “Page 6”, and Previous and Next keep their words in code on small screens (WCAG 2.4.4, 2.5.3).
-  After a page change, focus moves to the count or heading and the page title is updated (WCAG 2.4.2, 2.4.3).
-  Current page 13.1:1, numbers 17.6:1. Targets are 40×40, 44px on mobile; the table count is a polite live region (WCAG 1.4.3, 2.5.8, 4.1.3).

## radio
Real radio inputs with labels, grouped in a fieldset with a legend.

 Keyboard interaction for radios | Key | What it does |
| Tab | Enters the group on the selected radio (or the first). Tab again leaves the group. |
| ↑ ↓ ← → | Moves to the next radio and selects it. |
| Space | Selects the focused radio. |
-  Each radio has a <label for>, and the whole label is clickable (WCAG 1.3.1, 2.5.8).
-  The group is a fieldset with a legend; the hint and error are linked with aria-describedby (WCAG 1.3.1, 3.3.2).
-  Radios in a group share one name attribute, so arrow keys move between them (WCAG 2.1.1).
-  The border is 4.2:1 and the selected inner dot 5.9:1 (WCAG 1.4.11).
-  Active shows a 2px border/dark border, 14.3:1 (WCAG 2.4.7).

## search-field
Built on a native `input type="search"` inside `form role="search"`, so screen readers list it as the
page’s search landmark.

 Keyboard interaction for Search field | Key | What it does |
| Tab | Moves to the field, then to the Clear and Search buttons. |
| Enter | Runs the search. |
| Esc | Clears the field in most browsers. |
-  The search landmark (role="search") lets screen reader users jump straight to it (WCAG 1.3.1).
-  A label is always in the code, visually hidden in the header, so the field has a name (WCAG 4.1.2).
-  The Clear and Search buttons have names, “Clear search” and “Search” (WCAG 4.1.2).
-  The field and buttons are 40px tall, above the 24px minimum target (WCAG 2.5.8).
-  The placeholder is 6.6:1, so it stays readable (WCAG 1.4.3).

## select
Selects use native ` ` and ` ` elements. Combo boxes
follow the WAI-ARIA combobox pattern with a visible ` `.

 Keyboard interaction for selects and combo boxes | Key | What it does |
| Space or Alt + ↓ | Opens the list. |
| ↑ / ↓ | Moves through options. |
| Enter | Selects the option and closes the list. |
| Esc | Closes the list. On a combo box, Esc again clears the text. |
| Typing | Select: jumps to the first option starting with that letter. Combo box: filters the list. |
| Tab | Closes the list and moves to the next field. |
-  Every field has a visible label linked with for/id (WCAG 1.3.1, 3.3.2).
-  Combo boxes announce how many results match in a polite live region (WCAG 4.1.3).
-  The menu never covers the field and closes on Esc (WCAG 1.4.13).
-  Options are 40px tall, above the 24px minimum target (WCAG 2.5.8).
-  The chosen option uses a check icon, not colour alone (WCAG 1.4.1).
-  The field border is 4.2:1 and goes 2px when active (WCAG 1.4.11).

## stepper
People must know how many steps there are, which one they’re on and which are done, without relying
 on colour.

 Keyboard interaction for the stepper | Key | What it does |
| Tab | The stepper has no controls of its own. Tab moves on to the form on the page. |
| Shift + Tab | Moves back. |
| Enter or Space | Not used. People move between steps with the Continue and Back buttons. |
-  The steps are an ordered list, so screen readers announce how many there are (WCAG 1.3.1).
-  The current step has <code>aria-current="step"</code> (WCAG 4.1.2).
-  Done steps say “Completed” in hidden text, not only with a check icon (WCAG 1.1.1, 1.4.1).
-  The page title also names the step: “Your organisation – Step 2 of 3” (WCAG 2.4.2).
-  Markers and connectors meet 3:1 against the page (WCAG 1.4.11).
-  A step with an error says “There’s a problem” in hidden text, not only with the red icon (WCAG 1.4.1).

## tabs
Tabs follow the WAI-ARIA tabs pattern: only the selected tab is in the tab order, and the arrow keys move between tabs.

 Keyboard interaction for tabs | Key | What it does |
| Tab | Moves to the selected tab, then on to its panel. It doesn’t visit the other tabs. |
| ← / → | Moves to the previous or next tab and opens its panel. Wraps from last to first. |
| Enter / Space | With manual activation, opens the focused tab. On More, opens the menu. |
-  role="tablist", "tab" and "tabpanel", linked with aria-controls and aria-labelledby (WCAG 1.3.1, 4.1.2).
-  Roving tabindex: only the selected tab can be focused, and arrows move between tabs (WCAG 2.1.1, 2.4.3).
-  The selected tab has a 4px bar as well as darker text, not colour alone (WCAG 1.4.1).
-  Without JavaScript and in print, every panel shows under its heading, so nothing is hidden (WCAG 1.3.2).
-  Labels 6.6:1 and 17.6:1, bar 5.8:1. Tabs are at least 48px tall (WCAG 1.4.3, 1.4.11, 2.5.8).

## text-input
Built on native ` ` elements with a visible ` `, so it
works with keyboards, screen readers and browser autofill.

 Keyboard interaction for text inputs | Key | What it does |
| Tab | Moves to the next field, in the order they appear. |
| Shift + Tab | Moves back to the previous field. |
| Enter | Submits the form. In a search field, runs the search. |
-  Every field has a visible label linked with for/id (WCAG 1.3.1, 3.3.2).
-  Hints and errors are read with the label, using aria-describedby. Errors use words and a red border, not colour alone.
-  The field border is 4.2:1 and goes 2px when active, so it stands out (WCAG 1.4.11).
-  Fields are 40px tall, above the 24px minimum target (WCAG 2.5.8).
-  Type and autocomplete are set, so phones show the right keyboard and browsers can fill answers (WCAG 1.3.5).

## textarea
Built on a native ` ` with a visible ` `, so it
works with keyboards, screen readers and voice input.

 Keyboard interaction for textareas | Key | What it does |
| Tab | Moves out of the textarea. It never adds a tab character. |
| Shift + Tab | Moves back to the previous field. |
| Enter | Adds a new line. It never submits the form. |
-  The textarea has a visible label linked with for/id (WCAG 1.3.1, 3.3.2).
-  The character countdown is announced politely, without moving focus (WCAG 4.1.3).
-  The border is 4.2:1 and goes 2px when active (WCAG 1.4.11).
-  Text stays readable when zoomed to 200%; the box grows taller, never wider (WCAG 1.4.4, 1.4.10).
-  Errors use words and a red border, not colour alone (WCAG 1.4.1, 3.3.1).

## toast
A toast appears without people asking for it, so it is announced and never takes focus.

 Keyboard interaction for toasts | Key | What it does |
| Tab | Reaches the close button in reading order. The toast itself isn’t a Tab stop. |
| Shift + Tab | Moves back. |
| Enter or Space | Closes the toast. |
-  The state is in the words: a hidden “Success:”, “Information:”, “Warning:” or “Error:” starts the text (WCAG 1.4.1).
-  Toasts are announced with role="status" (success, info) or role="alert" (warning, error) (WCAG 4.1.3).
-  A toast never moves focus and never covers what people are using (WCAG 2.4.11).
-  The close button has at least a 24 × 24 click area (WCAG 2.5.8). Warnings and errors never close on their own (WCAG 2.2.1).
-  Title 17.6:1 and message 6.6:1 on the toast. Every status icon is 3:1 or more (WCAG 1.4.3, 1.4.11).

## toggle
A button with role=“switch”, labelled by the setting name, with On or Off shown in words.

 Keyboard interaction for toggles | Key | What it does |
| Tab | Moves focus to the switch. |
| Shift+Tab | Moves focus back to the previous element. |
| Space or Enter | Switches the setting on or off straight away. |
-  The switch is a button with role="switch" and aria-checked, named by the visible label (WCAG 4.1.2).
-  On or Off is shown in words beside the track, not by colour alone (WCAG 1.4.1).
-  When the setting changes, announce the result in a status message (WCAG 4.1.3).
-  The off track is 6.6:1 and the on track 5.9:1 against the page (WCAG 1.4.11).
-  Active shows a 2px border/dark focus ring around the track (WCAG 2.4.7).

## video-embed
Keyboard interaction for the video player | Key | What it does |
| Tab | Moves into the video and its native controls. |
| Space or Enter | Play or pause when the video control has focus. |
-  Use a title that names the video; it is the accessible name for the player.
-  Provide WebVTT captions when someone speaks.
-  Add a transcript link when speech is not fully covered by captions.
-  Use preload="none" so video data does not load until play.
-  Do not autoplay.
