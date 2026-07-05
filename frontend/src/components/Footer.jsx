import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './ui/Logo'

const Footer = () => {
  return (
    <footer data-scroll-section className="mt-section border-t border-white/[0.06] pt-16 pb-8">
      <div className="grid md:grid-cols-[2fr_1fr_1fr] gap-12 text-body-sm">
        <div className="flex flex-col gap-5">
          <Logo size="md" />
          <p className="text-neutral-400 leading-relaxed max-w-sm">
            <strong className="text-neutral-100 font-semibold">MedSot</strong> — premium healthcare scheduling.
            Book trusted doctors, get smart reminders, and manage your care in one place.
          </p>
        </div>

        <div>
          <p className="section-label !mb-4 !text-neutral-500">Company</p>
          <ul className="flex flex-col gap-3 text-neutral-400">
            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            <li><span className="cursor-default text-neutral-500">Privacy Policy</span></li>
          </ul>
        </div>

        <div>
          <p className="section-label !mb-4 !text-neutral-500">Contact</p>
          <ul className="flex flex-col gap-3 text-neutral-400">
            <li>+91-90000-90000</li>
            <li><a href="mailto:support@medsot.com" className="hover:text-accent transition-colors">support@medsot.com</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-small text-neutral-500">© 2025 MedSot — All Rights Reserved.</p>
        <p className="text-small text-neutral-600">Crafted with care for better healthcare access.</p>
      </div>
    </footer>
  )
}

export default Footer
