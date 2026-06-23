export type NavItem = {
  id: string;
  label: string;
  icon: string;
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'new', label: 'New Proposal', icon: 'PlusCircle' },
  { id: 'recent', label: 'Recent Proposals', icon: 'Clock' },
  { id: 'templates', label: 'Templates', icon: 'FileText' },
  { id: 'knowledge', label: 'Knowledge Base', icon: 'Database' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];
