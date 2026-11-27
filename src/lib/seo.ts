import { useEffect } from 'react'
import { SITE } from '@/config/site'

export interface PageMeta {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article'
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export function usePageMeta({
  title,
  description,
  path,
  image,
  type = 'website',
  jsonLd,
}: PageMeta): void {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const fullTitle = title.includes(SITE.name) ? title : `${title} · ${SITE.name}`
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
    const currentPath = window.location.pathname
    const canonicalPath =
      path ??
      (basePath && currentPath.startsWith(basePath)
        ? currentPath.slice(basePath.length) || '/'
        : currentPath)
    const canonicalUrl = `${SITE.url}${canonicalPath === '/' ? '/' : canonicalPath}`
    const imageUrl = image
      ? image.startsWith('http')
        ? image
        : `${SITE.url}${image}`
      : `${SITE.url}/og-cover.jpg`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertCanonical(canonicalUrl)

    const existing = document.getElementById('page-jsonld')
    if (jsonLdString) {
      const script = existing ?? document.createElement('script')
      script.id = 'page-jsonld'
      script.setAttribute('type', 'application/ld+json')
      script.textContent = jsonLdString
      if (!existing) document.head.appendChild(script)
    } else {
      existing?.remove()
    }
  }, [title, description, path, image, type, jsonLdString])
}
