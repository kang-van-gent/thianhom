export default defineEventHandler((event) => {
  const { siteStage, siteUrl } = useRuntimeConfig(event).public
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  // Preview pages stay crawlable on purpose: crawlers must be able to read their noindex tag.
  const lines = ['User-agent: *', 'Allow: /']
  if (siteStage === 'live' && siteUrl) lines.push(`Sitemap: ${siteUrl.replace(/\/$/, '')}/sitemap.xml`)
  return `${lines.join('\n')}\n`
})
