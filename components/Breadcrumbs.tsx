import Link from 'next/link'

interface BreadcrumbItem {
  label: string
  href: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      "item": `https://kaspertitleloans.com${item.href}`
    }))
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <nav aria-label="Breadcrumb" className="py-4" style={{ background: 'var(--color-background-alt)' }}>
        <div className="container mx-auto px-4">
          <ol className="flex items-center flex-wrap gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {items.map((item, index) => (
              <li key={item.href} className="flex items-center">
                {index > 0 && <span className="mx-2">&gt;</span>}
                {index === items.length - 1 ? (
                  <span style={{ color: 'var(--color-text)' }}>{item.label}</span>
                ) : (
                  <Link href={item.href} className="hover:underline" style={{ color: 'var(--color-accent)' }}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  )
}
