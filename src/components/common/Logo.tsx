import Link from 'next/link'
import React from 'react'
import { LogoIcon } from './Icons'

const Logo = () => {
  return (
    <Link className="flex gap-2 items-center" href={'/'}>
      <LogoIcon />
    </Link>
  )
}

export default Logo
