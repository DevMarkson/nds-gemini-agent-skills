# NDS WordPress Patterns, Starter Pages & `theme.json`

## 1. Starter Page Archetypes (`NDS_Starter_Pages`)

The setup wizard maps organisation types to starter page sets (created as unpublished drafts for Home, About, Contact):
- `federal_ministry` → **Ministry** (`template-1-*`)
- `agency_commission_parastatal` / `government_service` → **Service** (`template-2-*`)
- **Programme** (`template-3-*`) — available manually in `NDS → Add pages`

## 2. All 36 Registered Block Patterns

| File | Title | Slug | Category | Block Types |
| --- | --- | --- | --- | --- |
| `page-template-1-about.php` | Template 1: About | `nds/template-1-about` | `nds-pages` | `core/post-content` |
| `page-template-1-contact.php` | Template 1: Contact | `nds/template-1-contact` | `nds-pages` | `core/post-content` |
| `page-template-1-home.php` | Template 1: Home | `nds/template-1-home` | `nds-pages` | `core/post-content` |
| `page-template-2-about.php` | Template 2: About | `nds/template-2-about` | `nds-pages` | `core/post-content` |
| `page-template-2-contact.php` | Template 2: Contact | `nds/template-2-contact` | `nds-pages` | `core/post-content` |
| `page-template-2-home.php` | Template 2: Home | `nds/template-2-home` | `nds-pages` | `core/post-content` |
| `page-template-3-about.php` | Template 3: About | `nds/template-3-about` | `nds-pages` | `core/post-content` |
| `page-template-3-contact.php` | Template 3: Contact | `nds/template-3-contact` | `nds-pages` | `core/post-content` |
| `page-template-3-home.php` | Template 3: Home | `nds/template-3-home` | `nds-pages` | `core/post-content` |
| `section-about.php` | About | `nds/section-about` | `nds-sections` | — |
| `section-call-to-action.php` | Call to action | `nds/section-call-to-action` | `nds-sections` | — |
| `section-cards.php` | Cards | `nds/section-cards` | `nds-sections` | — |
| `section-community-finder.php` | Community finder | `nds/section-community-finder` | `nds-sections` | — |
| `section-contact-form.php` | Contact form | `nds/section-contact-form` | `nds-sections` | — |
| `section-contact-visit.php` | Visit or call us | `nds/section-contact-visit` | `nds-sections` | — |
| `section-faq.php` | Frequently asked questions | `nds/section-faq` | `nds-sections` | — |
| `section-featured-report.php` | Featured report | `nds/section-featured-report` | `nds-sections` | — |
| `section-gallery.php` | In pictures | `nds/section-gallery` | `nds-sections` | — |
| `section-hero.php` | Hero | `nds/section-hero` | `nds-sections` | — |
| `section-image-hero.php` | Image hero | `nds/section-image-hero` | `nds-sections` | — |
| `section-key-figures.php` | Key figures | `nds/section-key-figures` | `nds-sections` | — |
| `section-latest-posts.php` | Latest posts | `nds/section-latest-posts` | `nds-sections` | — |
| `section-leadership.php` | Leadership | `nds/section-leadership` | `nds-sections` | — |
| `section-logos.php` | Logos | `nds/section-logos` | `nds-sections` | — |
| `section-media-text.php` | Media and text | `nds/section-media-text` | `nds-sections` | — |
| `section-news.php` | Latest news | `nds/section-news` | `nds-sections` | — |
| `section-page-header.php` | Page header | `nds/section-page-header` | `nds-sections` | — |
| `section-publications.php` | Reports and publications | `nds/section-publications` | `nds-sections` | — |
| `section-reports-fees.php` | Fees and documents | `nds/section-reports-fees` | `nds-sections` | — |
| `section-search-hero.php` | Search hero | `nds/section-search-hero` | `nds-sections` | — |
| `section-statement.php` | Statement | `nds/section-statement` | `nds-sections` | — |
| `section-stay-safe.php` | Stay safe | `nds/section-stay-safe` | `nds-sections` | — |
| `section-steps.php` | Steps | `nds/section-steps` | `nds-sections` | — |
| `section-tabs.php` | Tabs | `nds/section-tabs` | `nds-sections` | — |
| `section-updates.php` | Updates and deadlines | `nds/section-updates` | `nds-sections` | — |
| `section-who-we-are.php` | Who we are | `nds/section-who-we-are` | `nds-sections` | — |

## 3. Official `theme.json` (v3)

```json
{
  "$schema": "https://schemas.wp.org/wp/6.5/theme.json",
  "version": 3,
  "settings": {
    "appearanceTools": true,
    "useRootPaddingAwareAlignments": true,
    "layout": {
      "contentSize": "var(--nds-wp-container-max)",
      "wideSize": "var(--nds-wp-container-max)"
    },
    "spacing": {
      "units": [
        "px",
        "rem",
        "%",
        "vw"
      ],
      "padding": true,
      "margin": true,
      "spacingSizes": [
        {
          "slug": "050",
          "size": "var(--nds-spacing-050)",
          "name": "050"
        },
        {
          "slug": "100",
          "size": "var(--nds-spacing-100)",
          "name": "100"
        },
        {
          "slug": "150",
          "size": "var(--nds-spacing-150)",
          "name": "150"
        },
        {
          "slug": "200",
          "size": "var(--nds-spacing-200)",
          "name": "200"
        },
        {
          "slug": "250",
          "size": "var(--nds-spacing-250)",
          "name": "250"
        },
        {
          "slug": "300",
          "size": "var(--nds-spacing-300)",
          "name": "300"
        },
        {
          "slug": "400",
          "size": "var(--nds-spacing-400)",
          "name": "400"
        },
        {
          "slug": "500",
          "size": "var(--nds-spacing-500)",
          "name": "500"
        },
        {
          "slug": "600",
          "size": "var(--nds-spacing-600)",
          "name": "600"
        },
        {
          "slug": "800",
          "size": "var(--nds-spacing-800)",
          "name": "800"
        },
        {
          "slug": "1000",
          "size": "var(--nds-spacing-1000)",
          "name": "1000"
        }
      ]
    },
    "typography": {
      "fluid": false,
      "fontFamilies": [
        {
          "slug": "nds-sans",
          "name": "NDS Sans",
          "fontFamily": "var(--nds-typography-family-sans)"
        }
      ],
      "fontSizes": [
        {
          "slug": "small",
          "size": "var(--nds-typography-body-small-size)",
          "name": "Small"
        },
        {
          "slug": "medium",
          "size": "var(--nds-typography-body-medium-size)",
          "name": "Medium"
        },
        {
          "slug": "large",
          "size": "var(--nds-typography-headline-small-size)",
          "name": "Large"
        },
        {
          "slug": "x-large",
          "size": "var(--nds-typography-display-medium-size)",
          "name": "Extra large"
        }
      ]
    },
    "color": {
      "defaultPalette": false,
      "defaultGradients": false,
      "palette": [
        {
          "slug": "nds-primary",
          "color": "var(--nds-color-action-primary-default)",
          "name": "NDS Primary"
        },
        {
          "slug": "nds-ink",
          "color": "var(--nds-color-text-primary)",
          "name": "NDS Ink"
        },
        {
          "slug": "nds-muted",
          "color": "var(--nds-color-text-secondary)",
          "name": "NDS Muted"
        },
        {
          "slug": "nds-surface",
          "color": "var(--nds-color-surface-muted)",
          "name": "NDS Surface"
        },
        {
          "slug": "nds-white",
          "color": "var(--nds-color-surface-canvas)",
          "name": "White"
        }
      ]
    }
  },
  "styles": {
    "spacing": {
      "padding": {
        "left": "var(--nds-grid-margin)",
        "right": "var(--nds-grid-margin)"
      }
    },
    "typography": {
      "fontFamily": "var(--nds-typography-family-sans)",
      "fontSize": "var(--nds-typography-body-medium-size)",
      "lineHeight": "var(--nds-typography-body-medium-line-height)"
    },
    "color": {
      "text": "var(--nds-color-text-primary)",
      "background": "var(--nds-color-surface-canvas)"
    },
    "elements": {
      "link": {
        "color": {
          "text": "var(--nds-color-text-link)"
        },
        ":hover": {
          "color": {
            "text": "var(--nds-color-action-primary-hover)"
          }
        }
      },
      "button": {
        "border": {
          "radius": "var(--nds-radius-050)",
          "color": "var(--nds-color-action-primary-border)",
          "width": "var(--nds-border-width-thin)",
          "style": "solid"
        },
        "color": {
          "background": "var(--nds-color-action-primary-default)",
          "text": "var(--nds-color-action-primary-text)"
        },
        "typography": {
          "fontFamily": "var(--nds-typography-family-sans)",
          "fontSize": "var(--nds-typography-label-medium-size)",
          "fontWeight": "var(--nds-typography-label-medium-weight)",
          "lineHeight": "var(--nds-typography-label-medium-line-height)",
          "letterSpacing": "var(--nds-typography-label-medium-letter-spacing)"
        },
        "spacing": {
          "padding": {
            "top": "var(--nds-spacing-100)",
            "bottom": "var(--nds-spacing-100)",
            "left": "var(--nds-spacing-200)",
            "right": "var(--nds-spacing-200)"
          }
        },
        ":hover": {
          "color": {
            "background": "var(--nds-color-action-primary-hover)",
            "text": "var(--nds-color-action-primary-text)"
          },
          "border": {
            "color": "var(--nds-color-action-primary-hover)"
          }
        }
      }
    }
  },
  "templateParts": [
    {
      "name": "header",
      "title": "Header",
      "area": "header"
    },
    {
      "name": "footer",
      "title": "Footer",
      "area": "footer"
    }
  ]
}
```
