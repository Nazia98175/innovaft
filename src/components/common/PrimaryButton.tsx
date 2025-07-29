import React, { forwardRef } from 'react'

interface PrimaryButtonProps {
  className?: string
  onClick?: (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => void
  children: React.ReactNode
  type?: 'submit' | 'reset' | 'button'
  disabled?: boolean
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
}

// Using forwardRef to properly handle the ref
const PrimaryButton = forwardRef<
  HTMLButtonElement & HTMLAnchorElement,
  PrimaryButtonProps
>(
  (
    {
      className = '',
      children,
      onClick,
      type = 'button',
      disabled = false,
      as = 'button',
      href,
      target,
      rel,
    },
    ref,
  ) => {
    const commonClasses = `primary-button whitespace-nowrap ${
      disabled ? 'opacity-70 cursor-not-allowed' : ''
    } ${className}`

    if (as === 'a' && href) {
      return (
        <a
          href={href}
          onClick={onClick}
          className={commonClasses}
          target={target}
          rel={rel}
          ref={ref as React.Ref<HTMLAnchorElement>}
        >
          {children}
        </a>
      )
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        onClick={onClick}
        type={type}
        disabled={disabled}
        className={commonClasses}
      >
        {children}
      </button>
    )
  },
)

PrimaryButton.displayName = 'PrimaryButton'
export default PrimaryButton
export { PrimaryButton }
