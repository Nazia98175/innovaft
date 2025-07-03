'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import CommonButton from './CommonButton'
import { navData } from './Helper'

const Navbar = () => {
  const pathname = usePathname()
  const isLearnPage = pathname === '/learn'

  const [isOpen, setIsOpen] = useState(false)

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isOpen)
    return () => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [isOpen])

  return (
    <>
      <nav className={isLearnPage ? 'bg-[#F2F4FF]' : ''}>
        {/* Top Navbar */}
        <div className="flex items-center justify-between py-3 px-4 md:px-6 xl:px-[150px] relative z-50 bg-transparent max-w-[1440px] w-full mx-auto">
          {/* Logo */}
          <div className="cursor-pointer">
            <img
              className="h-auto w-[150px] md:w-[209px]"
              src={'/images/logo.png'}
              alt="Company logo"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="gap-7 items-center hidden lg:flex">
            {navData.map((obj, idx) =>
              obj.type === 'section' ? (
                <ScrollLink
                  key={idx}
                  to={obj.link}
                  smooth={true}
                  duration={500}
                  offset={300} // Adjust offset for your navbar height
                  className="font-normal text-base text-[#4F4F4F] hover:text-primary transition duration-200 cursor-pointer"
                  activeClass="text-primary"
                  spy={true}
                >
                  {obj.title}
                </ScrollLink>
              ) : (
                <Link
                  key={idx}
                  href={obj.link}
                  className="font-normal text-base text-[#4F4F4F] hover:text-primary transition duration-200"
                >
                  {obj.title}
                </Link>
              ),
            )}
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
            {navData.map((obj, idx) =>
              obj.type === 'section' ? (
                <ScrollLink
                  key={idx}
                  to={obj.link}
                  smooth={true}
                  duration={10000}
                  offset={-80}
                  onClick={() => setIsOpen(false)}
                  className="w-fit py-4 text-xl font-medium text-shadeGrey hover:text-primary transition duration-200 cursor-pointer "
                  activeClass="text-primary"
                  spy={true}
                >
                  {obj.title}
                </ScrollLink>
              ) : (
                <Link
                  key={idx}
                  href={obj.link}
                  onClick={() => setIsOpen(false)}
                  className="w-fit py-4 text-xl font-medium text-shadeGrey hover:text-primary transition duration-200"
                >
                  {obj.title}
                </Link>
              ),
            )}
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
