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
import { isValidElement, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import type { BundledLanguage } from 'shiki/bundle/web'
import {
  CodeBlock,
  CodeBlockCopyButton,
} from '@/components/ai-elements/code-block'
import { cn } from '@/lib/utils'

interface DocsMarkdownProps {
  children: string
  className?: string
}

/**
 * Convert any heading text into a stable URL-safe slug suitable for `id=`.
 * Supports CJK characters and falls back to a counter-friendly form.
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '') // strip punctuation but keep letters/numbers
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function getTextFromChildren(children: ReactNode): string {
  if (children == null || children === false) return ''
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children)
  }
  if (Array.isArray(children)) {
    return children.map(getTextFromChildren).join('')
  }
  if (isValidElement(children)) {
    return getTextFromChildren(
      (children.props as { children?: ReactNode })?.children
    )
  }
  return ''
}

export function DocsMarkdown({ children, className }: DocsMarkdownProps) {
  return (
    <div
      className={cn(
        'docs-md max-w-none text-foreground/90',
        '[&>*:first-child]:mt-0 [&>*:last-child]:mb-0',
        '[overflow-wrap:anywhere] break-words',
        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          // Headings auto-id for anchor linking + TOC
          h1: ({ children: c, ...rest }) => {
            const id = slugify(getTextFromChildren(c))
            return (
              <h1 id={id} {...rest}>
                {c}
              </h1>
            )
          },
          h2: ({ children: c, ...rest }) => {
            const id = slugify(getTextFromChildren(c))
            return (
              <h2 id={id} {...rest}>
                {c}
              </h2>
            )
          },
          h3: ({ children: c, ...rest }) => {
            const id = slugify(getTextFromChildren(c))
            return (
              <h3 id={id} {...rest}>
                {c}
              </h3>
            )
          },
          // Links open external URLs in a new tab
          a: ({ href, ...props }) => {
            const isExternal = href?.startsWith('http')
            return (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                {...props}
              />
            )
          },
          // Replace <pre><code> with a Shiki-highlighted CodeBlock + copy button
          pre: ({ children }) => {
            // The default react-markdown pipeline wraps fenced code as
            // <pre><code class="language-xxx">...</code></pre>.
            const codeEl = Array.isArray(children) ? children[0] : children
            if (!isValidElement(codeEl)) {
              return <pre>{children}</pre>
            }
            const codeProps = codeEl.props as {
              className?: string
              children?: ReactNode
            }
            const className = codeProps.className ?? ''
            const match = /language-([\w-]+)/.exec(className)
            const language = (match?.[1] ?? 'text') as BundledLanguage
            const code = getTextFromChildren(codeProps.children).replace(
              /\n$/,
              ''
            )

            return (
              <div className='not-prose my-5'>
                <CodeBlock language={language} code={code}>
                  <CodeBlockCopyButton />
                </CodeBlock>
              </div>
            )
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
