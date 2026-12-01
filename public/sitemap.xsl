<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <title>Sitemap · Neev Data</title>
        <meta name="robots" content="noindex"/>
        <style>
          :root { color-scheme: light dark; }
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 2rem; background: #f8fafc; color: #0f172a; }
          h1 { font-size: 1.5rem; margin: 0 0 .25rem; }
          p.meta { color: #64748b; margin: 0 0 1.5rem; font-size: .9rem; }
          table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
          th, td { text-align: left; padding: .6rem .9rem; border-bottom: 1px solid #f1f5f9; font-size: .9rem; }
          th { background: #f1f5f9; font-weight: 600; text-transform: uppercase; font-size: .72rem; letter-spacing: .04em; color: #475569; }
          tr:last-child td { border-bottom: 0; }
          a { color: #0369a1; text-decoration: none; word-break: break-all; }
          a:hover { text-decoration: underline; }
          tr:hover td { background: #f8fafc; }
        </style>
      </head>
      <body>
        <h1>XML Sitemap</h1>
        <p class="meta">
          <xsl:choose>
            <xsl:when test="s:sitemapindex">
              This is a sitemap index containing <xsl:value-of select="count(s:sitemapindex/s:sitemap)"/> sitemaps.
            </xsl:when>
            <xsl:otherwise>
              This sitemap contains <xsl:value-of select="count(s:urlset/s:url)"/> URLs.
            </xsl:otherwise>
          </xsl:choose>
        </p>
        <xsl:if test="s:sitemapindex">
          <table>
            <thead><tr><th>Sitemap</th><th>Last Modified</th></tr></thead>
            <tbody>
              <xsl:for-each select="s:sitemapindex/s:sitemap">
                <tr>
                  <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td><xsl:value-of select="s:lastmod"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </xsl:if>
        <xsl:if test="s:urlset">
          <table>
            <thead><tr><th>URL</th><th>Last Modified</th><th>Change Freq</th><th>Priority</th></tr></thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td><xsl:value-of select="s:lastmod"/></td>
                  <td><xsl:value-of select="s:changefreq"/></td>
                  <td><xsl:value-of select="s:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </xsl:if>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
