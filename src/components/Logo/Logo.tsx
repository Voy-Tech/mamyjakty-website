import clsx from 'clsx'
import React from 'react'
import Image from 'next/image'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    <div className={clsx('relative h-[50px] w-[50px] rounded-full overflow-hidden border border-border/10', className)}>
      <Image
        src="/logo.jpg"
        alt="MAMY jak TY Logo"
        fill
        className="object-cover"
        loading={loading}
        priority={priority === 'high'}
      />
    </div>
  )
}
