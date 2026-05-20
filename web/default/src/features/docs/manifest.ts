/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import gettingStartedMd from '@/content/docs/getting-started.md?raw'
import languageSdksMd from '@/content/docs/language-sdks.md?raw'
import tokenManagementMd from '@/content/docs/token-management.md?raw'
import tokenUsageMd from '@/content/docs/token-usage.md?raw'
import toolsIntegrationMd from '@/content/docs/tools-integration.md?raw'

export interface DocItem {
  slug: string
  /** i18n key, will be passed to t() */
  titleKey: string
  /** raw markdown string (mutually exclusive with externalUrl) */
  content?: string
  /** when set, sidebar entry opens in a new tab; route loader will also redirect */
  externalUrl?: string
}

export interface DocCategory {
  /** i18n key */
  titleKey: string
  items: DocItem[]
}

/**
 * Documentation table of contents. Order here = render order in sidebar.
 *
 * To add a new doc:
 *   1. Drop a .md file under `src/content/docs/<slug>.md`
 *   2. Add an import above with `?raw` suffix
 *   3. Insert a new DocItem in the appropriate category
 *   4. Add titleKey to the i18n locale files (en + zh at minimum)
 */
export const DOCS_MANIFEST: DocCategory[] = [
  {
    titleKey: 'Quick Start',
    items: [
      {
        slug: 'getting-started',
        titleKey: 'Getting Started',
        content: gettingStartedMd,
      },
    ],
  },
  {
    titleKey: 'Token',
    items: [
      {
        slug: 'token-management',
        titleKey: 'Token Management',
        content: tokenManagementMd,
      },
      {
        slug: 'token-usage',
        titleKey: 'Token Usage',
        content: tokenUsageMd,
      },
    ],
  },
  {
    titleKey: 'Integrations',
    items: [
      {
        slug: 'tools-integration',
        titleKey: 'Tool Integration',
        content: toolsIntegrationMd,
      },
      {
        slug: 'language-sdks',
        titleKey: 'SDK & Code Examples',
        content: languageSdksMd,
      },
    ],
  },
]

export function findDocBySlug(slug: string): DocItem | undefined {
  for (const cat of DOCS_MANIFEST) {
    const item = cat.items.find((d) => d.slug === slug)
    if (item) return item
  }
  return undefined
}

export function getAllDocSlugs(): string[] {
  return DOCS_MANIFEST.flatMap((c) => c.items.map((i) => i.slug))
}

export const FIRST_DOC_SLUG = DOCS_MANIFEST[0]?.items[0]?.slug ?? 'getting-started'
