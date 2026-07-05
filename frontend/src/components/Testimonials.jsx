import React from 'react'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Patient',
    quote: 'Booking my cardiologist appointment took less than two minutes. MedSot feels like the future of healthcare.',
    rating: 5,
  },
  {
    name: 'James Okonkwo',
    role: 'Patient',
    quote: 'I found a pediatrician for my daughter through MedSot. Transparent fees, real availability, zero phone-tag.',
    rating: 5,
  },
  {
    name: 'Dr. Priya Sharma',
    role: 'General Physician',
    quote: 'My patients love the seamless booking flow. MedSot helps me focus on care instead of managing schedules.',
    rating: 5,
  },
  {
    name: 'Emily Chen',
    role: 'Patient',
    quote: 'The AI symptom checker pointed me to the right specialist instantly. Genuinely impressed by the experience.',
    rating: 5,
  },
]

const TestimonialCard = ({ item }) => (
  <div className="glass-card flex-shrink-0 w-[320px] md:w-[380px] p-7 flex flex-col gap-5 snap-center">
    <div className="flex gap-1 text-accent">
      {Array.from({ length: item.rating }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
    <p className="text-body-sm text-neutral-300 leading-relaxed flex-1">
      &ldquo;{item.quote}&rdquo;
    </p>
    <div className="pt-4 border-t border-white/[0.06]">
      <p className="text-h6 text-neutral-100 font-semibold">{item.name}</p>
      <p className="text-small text-neutral-500">{item.role}</p>
    </div>
  </div>
)

const Testimonials = () => {
  const doubled = [...testimonials, ...testimonials]

  return (
    <section data-scroll-section className="page-wrap overflow-hidden">
      <div data-reveal-header className="text-center mb-12 md:mb-16">
        <p className="section-label">Testimonials</p>
        <h2 className="section-title">Trusted by patients & doctors</h2>
        <p className="section-desc mx-auto">
          Real stories from people who use MedSot every day to access quality healthcare.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-void to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-void to-transparent z-10 pointer-events-none" />

        <div className="flex gap-5 animate-marquee hover:[animation-play-state:paused] w-max">
          {doubled.map((item, i) => (
            <TestimonialCard key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
