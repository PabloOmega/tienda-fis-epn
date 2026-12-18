import { useCallback, useState } from 'react'
import {
  AdminPanel,
  AuthForm,
  CartSidebar,
  Footer,
  HeroSection,
  Navbar,
  ProductCatalog,
  ProductDetail,
} from '../components/organisms'
import { Modal } from '../components/molecules'
import { MainTemplate } from '../components/templates'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { useProducts } from '../hooks/useProducts'
import { logoutUser } from '../services/authService'
import type { Product } from '../types/product'

/** Mensaje que explica por qué el carrito exige iniciar sesión. */
const CART_LOGIN_NOTICE =
  'Para usar el carrito de compras debes iniciar sesión. Guardamos tu carrito en tu cuenta para que no se pierda aunque cierres el navegador o cambies de dispositivo.'

/**
 * PÁGINA: HomePage (landing page)
 *
 * Es la ÚNICA página de la aplicación y cambia según quién la visita:
 *  - Visitante      -> ve el catálogo; al usar el carrito se le pide iniciar sesión.
 *  - Cliente        -> además puede usar el carrito (guardado en Firestore).
 *  - Administrador  -> además ve el panel CRUD de productos.
 *
 * En diseño atómico, la página es el nivel donde los datos REALES
 * (productos de Firestore, usuario de la sesión, carrito) llegan a la plantilla.
 */
export function HomePage() {
  const { user, profile, isAdmin, loading: authLoading } = useAuth()
  const { products, loading: productsLoading, error } = useProducts()
  const cart = useCart(products)

  const [isLoginOpen, setIsLoginOpen] = useState(false)
  /** Motivo por el que se abrió el login (null = lo abrió el usuario). */
  const [loginNotice, setLoginNotice] = useState<string | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  /**
   * Producto abierto en el modal de detalle. Guardamos solo su id y lo
   * buscamos en la lista en vivo: si el admin cambia el precio o el stock
   * mientras el modal está abierto, el detalle se actualiza solo.
   */
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)
  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? null
  const selectedInCart =
    cart.lines.find((line) => line.item.productId === selectedProductId)?.item.quantity ?? 0

  /** Abre el login normal (desde el botón "Iniciar sesión"). */
  const openLogin = () => {
    setLoginNotice(null)
    setIsLoginOpen(true)
  }

  /** Abre el login explicando por qué es necesario. */
  const requireLogin = () => {
    setLoginNotice(CART_LOGIN_NOTICE)
    setIsLoginOpen(true)
  }

  /** Botón "+" de una tarjeta o "Agregar al carrito" del detalle. */
  const handleAddToCart = (product: Product) => {
    if (!user) {
      // Cerramos el detalle para que el login no quede detrás de otro modal.
      setSelectedProductId(null)
      requireLogin()
      return
    }
    void cart.addProduct(product)
  }

  const closeProductDetail = useCallback(() => setSelectedProductId(null), [])

  /** Ícono del carrito en la barra superior. */
  const handleCartClick = () => {
    if (!user) {
      requireLogin()
      return
    }
    setIsCartOpen(true)
  }

  const handleLogout = () => {
    setIsCartOpen(false)
    void logoutUser()
  }

  // useCallback: la misma función en cada render, así el efecto de
  // CartSidebar (tecla Escape) no se vuelve a registrar innecesariamente.
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  return (
    <>
      <MainTemplate
        header={
          <Navbar
            profile={profile}
            isAdmin={isAdmin}
            authLoading={authLoading}
            cartCount={cart.itemCount}
            onCartClick={handleCartClick}
            onLoginClick={openLogin}
            onLogoutClick={handleLogout}
          />
        }
        footer={<Footer />}
      >
        <HeroSection productCount={products.length} />

        {/* Renderizado condicional: el panel solo existe para administradores. */}
        {isAdmin && <AdminPanel products={products} loading={productsLoading} />}

        <ProductCatalog
          products={products}
          loading={productsLoading}
          error={error}
          onAddToCart={handleAddToCart}
          onOpenProduct={(product) => setSelectedProductId(product.id)}
        />
      </MainTemplate>

      {/* Detalle del producto: se abre al pulsar una tarjeta. */}
      <Modal
        isOpen={selectedProduct !== null}
        onClose={closeProductDetail}
        ariaLabel={selectedProduct ? `Detalle de ${selectedProduct.name}` : undefined}
        size="lg"
      >
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            inCartQuantity={selectedInCart}
            onAddToCart={handleAddToCart}
          />
        )}
      </Modal>

      {/* La barra lateral solo puede abrirse si hay un usuario con sesión. */}
      <CartSidebar
        isOpen={isCartOpen && user !== null}
        onClose={closeCart}
        lines={cart.lines}
        itemCount={cart.itemCount}
        total={cart.total}
        onIncrement={(line) => void cart.increment(line)}
        onDecrement={(line) => void cart.decrement(line)}
        onRemove={(line) => void cart.remove(line)}
      />

      <Modal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)}>
        <AuthForm notice={loginNotice ?? undefined} onSuccess={() => setIsLoginOpen(false)} />
      </Modal>
    </>
  )
}
