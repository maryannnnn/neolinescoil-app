import type { NavLink, NavColumn, TopNavItem } from '@/config/navigation'

type CmsNav = {
  items?: Array<{
    navId?: string | null
    label?: string | null
    href?: string | null
    columns?: Array<{
      heading?: { label?: string | null; href?: string | null } | null
      items?: Array<{ label?: string | null; href?: string | null }> | null
    }> | null
    groups?: Array<{
      heading?: string | null
      items?: Array<{ label?: string | null; href?: string | null }> | null
    }> | null
  }> | null
}

function link(item?: { label?: string | null; href?: string | null } | null): NavLink {
  return { label: item?.label || '', href: item?.href || undefined }
}

export function navFromCms(doc: CmsNav | null | undefined): TopNavItem[] {
  if (!doc?.items?.length) return []
  return doc.items.map((item) => {
    const columns: NavColumn[] | undefined = item.columns?.length
      ? item.columns
          .filter((col) => !/pricing|прайс|price|מחיר/i.test(col.heading?.label || ''))
          .map((col) => ({
            heading: link(col.heading),
            items: (col.items || []).map((entry) => link(entry)),
          }))
      : undefined
    const groups = item.groups?.length
      ? item.groups.map((group) => ({
          heading: group.heading || '',
          items: (group.items || []).map((entry) => link(entry)),
        }))
      : undefined
    return {
      id: item.navId || item.label || 'item',
      label: item.label || '',
      href: item.href || undefined,
      columns,
      groups,
    }
  })
}
