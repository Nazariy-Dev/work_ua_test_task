'use client'

type ErrorPageProps = {
  retry: () => void
}

export function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <main className="mx-auto flex w-full max-w-320 flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-h1 font-semibold">Щось пішло не так</h1>
      <p className="text-muted">Не вдалося завантажити сторінку. Спробуйте ще раз.</p>
      <button
        type="button"
        onClick={retry}
        className="h-11 cursor-pointer rounded-md bg-accent px-6 text-body font-semibold text-white hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Спробувати ще раз
      </button>
    </main>
  )
}
