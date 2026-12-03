import { useEffect } from 'react'
import { siteConfig } from '../config/siteConfig'

export default function Seo({ title, description, path = '' }) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.name}`

    const setMeta = (name, content, attribute = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, name)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    setMeta('description', description)
    setMeta('og:title', `${title} | ${siteConfig.name}`, 'property')
    setMeta('og:description', description, 'property')
    setMeta('og:type', 'website', 'property')
    setMeta('og:url', `${siteConfig.canonicalBase}${path}`, 'property')

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${siteConfig.canonicalBase}${path}`)
  }, [title, description, path])

  return null
}
