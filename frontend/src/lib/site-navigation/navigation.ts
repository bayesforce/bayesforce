// Keep team and product links aligned so visitors can find both views of the same work.
export const teams = [
  { team: 'Analytics teams', solution: 'analytics', product: 'Seeker', slug: 'seeker' },
  { team: 'Customer support teams', solution: 'customer-support', product: 'Mender', slug: 'mender' },
  { team: 'Finance teams', solution: 'finance', product: 'Financer', slug: 'financer' },
  { team: 'Investment teams', solution: 'investment', product: 'Investor', slug: 'investor' },
  { team: 'Sales teams', solution: 'sales', product: 'Closer', slug: 'closer' }
];

export const navigationGroups = [
  {
    label: 'Solutions',
    links: teams.map(({ team, solution, product }) => ({
      label: team, description: product, href: `/solutions/${solution}`
    }))
  },
  {
    label: 'Products',
    links: teams.map(({ product, slug, team }) => ({
      label: product, description: team, href: `/products/${slug}`
    }))
  },
  {
    label: 'Insights',
    links: [
      { label: 'Playbooks', description: 'Practical guides', href: '/insights/playbooks' },
      { label: 'Perspectives', description: 'Ideas and analysis', href: '/insights/perspectives' }
    ]
  }
];
