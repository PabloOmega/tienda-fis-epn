import type { Timestamp } from 'firebase/firestore'

/**
 * Roles posibles dentro del sistema.
 *  - `cliente`: solo puede ver el catálogo.
 *  - `admin`  : además puede crear, editar y eliminar productos (CRUD).
 *
 * Se usa un "union type" de TypeScript en lugar de un `enum` de Java:
 * la variable solo puede tomar uno de estos dos textos.
 */
export type UserRole = 'admin' | 'cliente'

/**
 * Perfil de usuario guardado en la colección `users` de Firestore.
 *
 * IMPORTANTE: aquí NO se guarda la contraseña. Firebase Authentication
 * administra las credenciales de forma segura; nosotros solo guardamos datos
 * de perfil (para una futura página de "Mi perfil") y el rol.
 *
 * El id del documento es el mismo `uid` que genera Firebase Authentication,
 * así relacionamos fácilmente "usuario autenticado" <-> "perfil".
 */
export interface UserProfile {
  /** Identificador del usuario en Firebase Authentication. */
  uid: string
  /** Correo electrónico con el que se registró. */
  email: string
  /** Nombre a mostrar en la interfaz. */
  displayName: string
  /** Rol que determina los permisos del usuario. */
  role: UserRole
  /** Fecha de registro. */
  createdAt?: Timestamp | null
  /** Fecha del último inicio de sesión. */
  lastLoginAt?: Timestamp | null
}
