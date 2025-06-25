import Footer from '@/components/common/Footer'
import Navbar from '@/components/common/Navbar'
import GetStarted from '@/components/marketing/GetStarted'
import ContactUsForm from '@/components/common/ContactUsForm'
import React from 'react'

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <ContactUsForm />
      <GetStarted />
      <Footer />
    </>
  )
}

export default ContactPage
