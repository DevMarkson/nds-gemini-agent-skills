# NDS Colour System & Contrast Rules

Source: `https://www.design.gov.ng/foundations/color/`, `@nigerian-design-system/tokens@1.2.0`, and `@nigerian-design-system/a11y-tests@1.2.0`.

## 1. Naija Static National Colours

Static colours never change with theme or brand mode. Use for brand moments and the Coat of Arms—never directly as arbitrary UI body text:

| Name | CSS Variable | Hex | Contrast Notes |
| :--- | :--- | :--- | :--- |
| Naija Green | `--nds-color-static-naija-green` | `#007345` | `5.8:1` with white text; safe for white text/icons at any size |
| Naija Red | `--nds-color-static-naija-red` | `#D32F2F` | `4.9:1` with white text; used for ReportGov special button (`--nds-button--special`) |
| Naija Yellow | `--nds-color-static-naija-yellow` | `#CA8A04` | Only `2.9:1` with white text — **use dark text (`6.1:1`) on it** |
| Static White | `--nds-color-static-white` | `#FDFDFD` | Always light (e.g. masthead, reversed assets) |
| Static Black | `--nds-color-static-black` | `#171717` | Always dark |

## 2. Semantic Colour Roles (Light Theme)

### Text Tokens (on `surface/canvas` `#FDFDFD`)
| Token | CSS Variable | Hex | Contrast | Use |
| :--- | :--- | :--- | :--- | :--- |
| `text/primary` | `--nds-color-text-primary` | `#171717` | `17.6:1` (Pass) | Headings, body copy, icons |
| `text/secondary` | `--nds-color-text-secondary` | `#5C5C5C` | `6.6:1` (Pass) | Descriptions, hints, form labels |
| `text/muted` | `--nds-color-text-muted` | `#5C5C5C` | `6.6:1` (Pass) | Captions, timestamps, placeholders, visited links |
| `text/disabled` | `--nds-color-text-disabled` | `#A3A3A3` | `2.5:1` (Exempt) | Inactive controls only—never readable body copy |
| `text/white` | `--nds-color-text-white` | `#FDFDFD` | `5.8:1` on green | Text/icons on solid fills (primary/secondary buttons) |
| `text/link` | `--nds-color-text-link` | `#007345` | `5.8:1` (Pass) | Inline text links |

### Surface Tokens
| Token | CSS Variable | Hex | Use |
| :--- | :--- | :--- | :--- |
| `surface/canvas` | `--nds-color-surface-canvas` | `#FDFDFD` | Main page background |
| `surface/subtle` | `--nds-color-surface-subtle` | `#FAFAFA` | Panels, hover/selected table rows |
| `surface/muted` | `--nds-color-surface-muted` | `#F5F5F5` | Table header rows, adjacent alternating sections |
| `surface/container` | `--nds-color-surface-container` | `#EBEBEB` | Containers needing a defined edge without a border |

### Border Tokens
| Token | CSS Variable | Hex | Contrast | Use |
| :--- | :--- | :--- | :--- | :--- |
| `border/divider` | `--nds-color-border-divider` | `#EBEBEB` | `1.2:1` (decorative) | Inner lines: table rows, list items, menu sections |
| `border/subtle` | `--nds-color-border-subtle` | `#EBEBEB` | `1.2:1` (decorative) | Disabled control outlines, quiet containers |
| `border/default` | `--nds-color-border-default` | `#D1D1D1` | `1.5:1` (decorative) | Outer edge of cards, tables, tiles |
| `border/strong` | `--nds-color-border-strong` | `#7B7B7B` | `4.2:1` (Pass >=3:1) | Default outlines of form fields and controls |
| `border/dark` | `--nds-color-border-dark` | `#292929` | `14.3:1` (Pass >=3:1) | Active/focused field border, high-contrast outlines |
| `border/focus` | `--nds-color-border-focus` | `#008751` | `4.5:1` Light (`6.0:1` Dark) | Keyboard `:focus-visible` ring (follows brand 500) |

> **Known Docs Site Note:** `design.gov.ng/accessibility/` notes a known contrast issue where one focus ring variant measured `2.95:1` against white (under `3:1`) and is being darkened; in `--nds-color-border-focus`, `#008751` is `4.5:1` against `#FDFDFD`. Always test rendered `:focus-visible` rings in browsers!

### Action Tokens (`--nds-color-action-<role>-<state>`)
| Role | Default | Hover | Pressed | Disabled | Text | Border | Subtle |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary** | `#007345` | `#005C37` | `#00452A` | `#EBEBEB` | `#FDFDFD` | `#007345` | `#E6F5EE` |
| **Secondary** | `#292929` | `#333333` | `#1C1C1C` | `#EBEBEB` | `#FDFDFD` | `#333333` | `#F5F5F5` |
| **Tertiary** | `#FAFAFA` | `#EBEBEB` | `#D1D1D1` | `#EBEBEB` | `#1C1C1C` | `#EBEBEB` | `#F5F5F5` |

### Status Tokens (`--nds-color-status-<kind>-*`)
| Status | Surface (solid/text/icon) | Background (panel) | Border | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Success** | `#007345` | `#E6F5EE` | `#99D5B8` | Pair with `nds-icon-success` + words |
| **Warning** | `#A16207` (`4.8:1` on canvas) | `#FFFBEB` | `#FEF08A` | Pair with `nds-icon-warning`; dark text on solid yellow (`#CA8A04`) |
| **Info** | `#235BE6` (`hover: #1D49BF`, `pressed: #183A99`) | `#F4F7FE` | `#D5E1FA` | Pair with `nds-icon-info` + words |
| **Error** | `#D32F2F` (`4.9:1` on canvas) | `#FFF5F5` | `#FDD8D8` | Pair with `nds-icon-error` / exclamation + `"Error:"` |

### Brand Scale (`--nds-color-brand-<step>`, Naija Green Default)
`50: #E6F5EE` · `100: #C2E7D5` · `200: #99D5B9` · `300: #6FBF98` · `400: #3DA778` · `500: #008751` · `600: #007345` · `700: #005C37` · `800: #00452A` · `900: #002F1B` · `950: #001C10`.
