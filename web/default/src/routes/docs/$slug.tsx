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
import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '@/features/docs'
import { findDocBySlug } from '@/features/docs/manifest'

export const Route = createFileRoute('/docs/$slug')({
  loader: ({ params }) => {
    const doc = findDocBySlug(params.slug)
    if (!doc) throw notFound()
    // External docs entry — hop to the external URL on the client and render
    // a minimal placeholder while the browser navigates.
    if (doc.externalUrl) {
      if (typeof window !== 'undefined') {
        window.location.href = doc.externalUrl
      }
      return doc
    }
    return doc
  },
  component: DocsRouteComponent,
})

function DocsRouteComponent() {
  const doc = Route.useLoaderData()
  if (doc.externalUrl) {
    // Navigating away; render nothing
    return null
  }
  return <DocsPage doc={doc} />
}
