'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import CommonButton from './CommonButton'
import { navData } from './Helper'
import Logo from './Logo'

const Navbar = () => {
  const pathname = usePathname()
  const isLearnPage = pathname === '/learn'
  const isHomePage = pathname === '/'

  // Pages that have sections available for scrolling
  const pagesWithSections = ['/', '/learn']
  const canScrollToSections = pagesWithSections.includes(pathname)

  const [isOpen, setIsOpen] = useState(false)

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isOpen)
    return () => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [isOpen])

  // Function to check if a regular link is active
  const isLinkActive = (link: string) => {
    return pathname === link || (link !== '/' && pathname.startsWith(link))
  }

  // Function to render navigation items with conditional portfolio/our-skills logic
  interface NavItem {
    link: string
    title: string
    type?: 'section' | string
  }

  interface RenderNavItemProps {
    obj: NavItem
    idx: number
  }

  const renderNavItem = (obj: NavItem, idx: number): React.ReactNode => {
    // Check if this is the portfolio item and we're on learn page
    if (obj.link === 'portfolio' && isLearnPage) {
      return (
        <ScrollLink
          key={idx}
          to="our-skills"
          smooth={true}
          duration={500}
          offset={300}
          className={`font-normal text-base hover:text-primary transition duration-200 cursor-pointer ${
            isLinkActive('/#our-skills') ? 'text-primary' : 'text-[#4F4F4F]'
          }`}
          activeClass="text-primary"
          spy={true}
        >
          Our Skills
        </ScrollLink>
      )
    }

    // For mobile menu version on learn page
    if (obj.link === 'portfolio' && isLearnPage && isOpen) {
      return (
        <ScrollLink
          key={idx}
          to="our-skills"
          smooth={true}
          duration={10000}
          offset={-80}
          onClick={() => setIsOpen(false)}
          className={`w-fit py-4 text-xl font-medium hover:text-primary transition duration-200 cursor-pointer ${
            isLinkActive('/#our-skills') ? 'text-primary' : 'text-shadeGrey'
          }`}
          activeClass="text-primary"
          spy={true}
        >
          Our Skills
        </ScrollLink>
      )
    }

    // Handle section-based navigation
    if (obj.type === 'section') {
      // If we're on a page that has sections (home or learn), use ScrollLink for smooth scrolling
      if (canScrollToSections) {
        return (
          <ScrollLink
            key={idx}
            to={obj.link}
            smooth={true}
            duration={isOpen ? 10000 : 500}
            offset={isOpen ? -80 : 300}
            onClick={isOpen ? () => setIsOpen(false) : undefined}
            className={`font-normal text-base hover:text-primary transition duration-200 cursor-pointer ${
              isOpen 
                ? `w-fit py-4 text-xl font-medium ${isLinkActive(`/#${obj.link}`) ? 'text-primary' : 'text-shadeGrey'}`
                : `${isLinkActive(`/#${obj.link}`) ? 'text-primary' : 'text-[#4F4F4F]'}`
            }`}
            activeClass="text-primary"
            spy={true}
          >
            {obj.title}
          </ScrollLink>
        )
      } else {
        // If we're on pages like /contact, /request-a-call, /book-a-free-demo, redirect to home page with hash
        return (
          <Link
            key={idx}
            href={`/#${obj.link}`}
            onClick={isOpen ? () => setIsOpen(false) : undefined}
            className={`font-normal text-base hover:text-primary transition duration-200 ${
              isOpen 
                ? `w-fit py-4 text-xl font-medium ${isLinkActive(`/#${obj.link}`) ? 'text-primary' : 'text-shadeGrey'}`
                : `${isLinkActive(`/#${obj.link}`) ? 'text-primary' : 'text-[#4F4F4F]'}`
            }`}
          >
            {obj.title}
          </Link>
        )
      }
    } else {
      // Regular page navigation
      return (
        <Link
          key={idx}
          href={obj.link}
          onClick={isOpen ? () => setIsOpen(false) : undefined}
          className={`font-normal text-base hover:text-primary transition duration-200 ${
            isOpen 
              ? `w-fit py-4 text-xl font-medium ${isLinkActive(obj.link) ? 'text-primary' : 'text-shadeGrey'}`
              : `${isLinkActive(obj.link) ? 'text-primary' : 'text-[#4F4F4F]'}`
          }`}
        >
          {obj.title}
        </Link>
      )
    }
  }

  return (
    <>
      <nav className={isLearnPage ? 'bg-[#F2F4FF]' : ''}>
        {/* Top Navbar */}
        <div className="flex items-center justify-between py-3 px-4 md:px-6 xl:px-[150px] relative z-50 bg-transparent max-w-[1440px] w-full mx-auto">
          {/* Logo */}
          <div className="cursor-pointer">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="gap-7 items-center hidden lg:flex">
            {navData.map((obj, idx) => renderNavItem(obj, idx))}
          </div>

          {/* Join Now Button (Desktop Only) */}
          <Link href="/book-a-free-demo">
            <CommonButton
              text="Book Demo"
              className="lg:flex hidden text-center"
            />
          </Link>

          {/* Hamburger Button */}
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden z-50 cursor-pointer flex items-center justify-center h-12 w-12"
            role="button"
            tabIndex={0}
          >
            <div className="relative w-6 h-6">
              {/* Top Line */}
              <span
                className={`absolute left-0 w-full border-b-[3px] rounded-sm border-mattBlack transition-all duration-300 ease-in-out ${
                  isOpen ? 'rotate-45 top-1/2' : 'top-[6px]'
                }`}
              />
              {/* Middle Line */}
              <span
                className={`absolute left-0 w-full border-b-[3px] rounded-sm border-mattBlack transition-all duration-300 ease-in-out ${
                  isOpen ? 'opacity-0 top-1/2' : 'top-[12px] opacity-100'
                }`}
              />
              {/* Bottom Line */}
              <span
                className={`absolute left-0 w-full border-b-[3px] rounded-sm border-mattBlack transition-all duration-300 ease-in-out ${
                  isOpen ? '-rotate-45 top-1/2' : 'top-[18.5px]'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Full-Screen Slide-in Menu */}
        <div
          className={`fixed inset-0 z-40 bg-white transform transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col items-center justify-center px-6 gap-0 text-left min-h-screen">
            {navData.map((obj, idx) => renderNavItem(obj, idx))}
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar