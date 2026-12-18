import { Logo } from '../components/atoms'

/**
 * PÁGINA: SetupPage
 * Se muestra solo si falta el archivo `.env.local` con las credenciales de
 * Firebase. Explica cómo configurarlo para que el proyecto arranque.
 */
export function SetupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <Logo />
        <h1 className="mt-6 text-2xl font-bold text-slate-900">Falta configurar Firebase</h1>
        <p className="mt-2 text-slate-600">
          La aplicación necesita las credenciales de tu proyecto de Firebase para funcionar.
        </p>
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          <li>
            Copia el archivo <code className="rounded bg-slate-100 px-1">.env.example</code> y
            renómbralo a <code className="rounded bg-slate-100 px-1">.env.local</code>.
          </li>
          <li>
            En la consola de Firebase ve a <em>Configuración del proyecto → Tus apps → App web</em> y
            copia los valores de <code className="rounded bg-slate-100 px-1">firebaseConfig</code>.
          </li>
          <li>Pega cada valor en su variable correspondiente.</li>
          <li>
            Detén y vuelve a ejecutar <code className="rounded bg-slate-100 px-1">npm run dev</code>.
          </li>
        </ol>
        <p className="mt-6 text-sm text-slate-500">Revisa el README.md para la guía completa.</p>
      </div>
    </div>
  )
}
