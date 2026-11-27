import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
        { label: 'Analytics', icon: 'chart', href: '/charts' },
      ],
    },
    {
      title: 'Billing',
      items: [
        { label: 'Assinaturas', icon: 'refresh-cw', href: '/assinaturas' },
        { label: 'Clientes', icon: 'users', href: '/clientes' },
        { label: 'Planos', icon: 'tag', href: '/planos' },
        { label: 'Faturas', icon: 'dollar', href: '/faturas' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})
