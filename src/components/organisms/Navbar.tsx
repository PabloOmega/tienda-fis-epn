import type { UserProfile } from '../../types/user'
import { Badge, Button, Logo, Spinner } from '../atoms'
import { CartButton } from '../molecules'

interface NavbarProps {
  /** Perfil del usuario con sesión (null = visitante). */
  profile: UserProfile | null
  isAdmin: boolean
  /** `true` mientras se verifica la sesión al cargar la página. */
  authLoading: boolean
  /** Unidades en el carrito (globo rojo sobre el ícono). */
  cartCount: number
  onCartClick: () => void
  onLoginClick: () => void
  onLogoutClick: () => void
}

/**
 * ORGANISMO: Navbar
 * Barra superior fija. Muestra el logo, los enlaces de la página, el ícono
 * del carrito y, según haya sesión o no, el botón "Iniciar sesión" o los
 * datos del usuario.
 */
export function Navbar({
  profile,
  isAdmin,
  authLoading,
  cartCount,
  onCartClick,
  onLoginClick,
  onLogoutClick,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#inicio" aria-label="Ir al inicio">
          <Logo />
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#catalogo" className="hover:text-slate-900">
            Catálogo
          </a>
          {isAdmin && (
            <a href="#admin" className="hover:text-slate-900">
              Administración
            </a>
          )}
        </div>

        <div className="flex items-center gap-3">
          <CartButton count={cartCount} onClick={onCartClick} />

          {authLoading ? (
            <Spinner size="sm" className="text-slate-400" />
          ) : profile ? (
            <>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-900">{profile.displayName}</p>
                <Badge tone={isAdmin ? 'brand' : 'neutral'}>
                  {isAdmin ? 'Administrador' : 'Cliente'}
                </Badge>
              </div>
              <Button variant="secondary" size="sm" onClick={onLogoutClick}>
                Cerrar sesión
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={onLoginClick}>
              Iniciar sesión
            </Button>
          )}
        </div>
      </nav>
    </header>
  )
}
