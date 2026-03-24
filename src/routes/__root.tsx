import { HeadContent, Scripts, createRootRoute, Outlet } from '@tanstack/react-router'
import ReadAloudButton from '@/components/ReadAloudButton'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'WordWizard - English Learning Adventure! 🌟' },
    ],
  }),
  component: RootComponent,
  shellComponent: RootDocument,
})

function RootComponent() {
  return (
    <main>
      <header className="flex items-center justify-center gap-3 pt-4 pb-2">
        <img
          src="/logo.png"
          alt="Invictus Innovation logo"
          className="h-12 w-12 rounded-full object-cover shadow-md ring-2 ring-white/60"
        />
        <span className="fredoka text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent drop-shadow-sm">
          WordWizard
        </span>
      </header>
      <Outlet />
      <ReadAloudButton />
    </main>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
