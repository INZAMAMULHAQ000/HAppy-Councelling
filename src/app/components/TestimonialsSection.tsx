import React from 'react';
import Icon from '@/components/ui/AppIcon';

const testimonials = [
{
  name: 'Family',
  role: 'Counselling Clients',
  location: '60 & 52 yrs',
  quote:
  '"Sampath has a unique set of abilities which make him provide a variety of Counselling services to people in need. He has an excellent clarity of perception that facilitates providing solutions to common issues in human relationships such as between parents and sons/daughters and between husband and wife. He can also investigate and solve personal issues arising from one\'s past."',
  rating: 5,
  span: 'col-span-1'
},
{
  name: 'Female Client',
  role: 'Individual Counselling',
  location: '32 yrs',
  quote:
  '"I was in deep depression for more than 3 years. I took treatment, but couldn\'t come out of it. I met Sampath in a yoga foundation. I got an appointment and spoke with him in detail during the next week."',
  rating: 5,
  span: 'col-span-1'
},
{
  name: 'Female Client',
  role: 'Couples Counselling',
  location: '37 yrs',
  quote:
  '"We heard about Sampath through another friend and my husband started talking with him first. The first call was about 3 hrs. As soon as the first call, I saw the light at the end of the tunnel. We noticed many differences in both our attitudes in few months."',
  rating: 5,
  span: 'lg:col-span-2'
}];


function StarRating({ count }: {count: number;}) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) =>
      <Icon key={i} name="StarIcon" size={14} variant="solid" className="text-accent" />
      )}
    </div>);

}

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="w-full px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="max-w-xl mx-auto text-center mb-16">
          <p
            data-aos="fade-down"
            data-aos-duration="700"
            className="section-label mb-4">
            
            Client Stories
          </p>
          <h2
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="font-display text-4xl md:text-5xl font-light text-foreground tracking-tight leading-tight mb-6">
            
            Healing, in their own{' '}
            <span className="italic text-primary">words</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
            className="text-muted-foreground leading-relaxed">
            
            Real people, real experiences. Every story here belongs to someone 
            who took a brave first step.
          </p>
        </div>

        {/* Testimonials Grid */}
        {/* BENTO AUDIT: 3 cards — Card1 (col-1), Card2 (col-1), Card3 (lg:col-span-2) */}
        {/* Row 1: [col-1: Meredith cs-1] [col-2: David&Priya cs-1] */}
        {/* Row 2: [col-1..2: Jordan cs-2] */}
        {/* Placed 3/3 ✓ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="calm-card p-8 flex flex-col gap-6">
            
            <StarRating count={testimonials[0].rating} />
            <p className="text-foreground leading-relaxed font-light italic text-base flex-1">
              {testimonials[0].quote}
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm font-semibold text-foreground">{testimonials[0].name}</p>
                <p className="text-xs text-muted-foreground">{testimonials[0].role}</p>
                <p className="text-xs text-accent font-medium">{testimonials[0].location}</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="200"
            className="calm-card p-8 flex flex-col gap-6">
            
            <StarRating count={testimonials[1].rating} />
            <p className="text-foreground leading-relaxed font-light italic text-base flex-1">
              {testimonials[1].quote}
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm font-semibold text-foreground">{testimonials[1].name}</p>
                <p className="text-xs text-muted-foreground">{testimonials[1].role}</p>
                <p className="text-xs text-accent font-medium">{testimonials[1].location}</p>
              </div>
            </div>
          </div>

          {/* Card 3 — spans full width */}
          <div
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="300"
            className="calm-card md:col-span-2 p-8 flex flex-col gap-6">
            
            <StarRating count={testimonials[2].rating} />
            <p className="text-foreground leading-relaxed font-light italic text-lg flex-1">
              {testimonials[2].quote}
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm font-semibold text-foreground">{testimonials[2].name}</p>
                <p className="text-xs text-muted-foreground">{testimonials[2].role}</p>
                <p className="text-xs text-accent font-medium">{testimonials[2].location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust note */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="200"
          className="mt-12 text-center">
          
          <p className="text-xs text-muted-foreground italic">
            All testimonials are shared with full consent. Names may be changed to protect privacy.
          </p>
        </div>
      </div>
    </section>);

}