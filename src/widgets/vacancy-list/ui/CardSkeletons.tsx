import clsx from 'clsx'

const bone = 'animate-pulse rounded-md bg-divider'

export function CardSkeletons() {
  return (
    <ul aria-hidden className="flex flex-col gap-4">
      {Array.from({ length: 4 }, (_, index) => (
        <li
          key={index}
          className="grid grid-cols-[auto_1fr_auto] gap-3 rounded-2xl border border-line bg-surface py-4 pr-3 pl-4 md:gap-x-4 md:gap-y-2 md:rounded-xl md:py-5 md:pr-4 md:pl-6"
        >
          <div className={clsx(bone, 'size-12 md:row-span-3 md:size-14')} />
          <div className="flex flex-col gap-2 pt-0.5">
            <div className={clsx(bone, 'h-5 w-3/4 max-w-80')} />
            <div className={clsx(bone, 'h-4 w-32')} />
          </div>
          <div className={clsx(bone, 'size-11 justify-self-end')} />
          <div className="col-span-full flex flex-col gap-3 md:col-span-1 md:col-start-2 md:flex-row md:gap-5">
            <div className={clsx(bone, 'h-5 w-36')} />
            <div className={clsx(bone, 'h-5 w-40')} />
          </div>
          <div className="col-span-full flex gap-2 md:col-span-1 md:col-start-2">
            <div className={clsx(bone, 'h-7.5 w-16 rounded-full')} />
            <div className={clsx(bone, 'h-7.5 w-14 rounded-full')} />
            <div className={clsx(bone, 'h-7.5 w-20 rounded-full')} />
          </div>
          <div
            className={clsx(
              bone,
              'col-span-full h-4 w-24 md:col-span-1 md:col-start-3 md:row-start-3 md:self-end',
            )}
          />
        </li>
      ))}
    </ul>
  )
}
