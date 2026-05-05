import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const services = [
{
  id: 'individual',
  label: 'Individual Counselling',
  title: 'Personal, one-on-one support',
  description:
  'Life can feel overwhelming, and sometimes we need a compassionate, trained professional to help us make sense of it all. Individual counselling provides a private, confidential setting where you can explore your thoughts, emotions, and experiences without fear of judgment.',
  details: [
  'Anxiety, stress & panic management',
  'Depression and low mood support',
  'Grief, loss & bereavement',
  'Life transitions & identity challenges',
  'Trauma-informed therapy',
  'Self-esteem and confidence building'],

  duration: '50 minutes per session',
  frequency: 'Weekly or fortnightly',
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_185fd376f-1766517947869.png",
  imageAlt: 'Counsellor and client in a warm, softly lit private therapy room with comfortable chairs and calming decor',
  icon: 'UserIcon',
  reverse: false
},
{
  id: 'couples',
  label: 'Couples Therapy',
  title: 'Rebuilding connection together',
  description:
  'Relationships take work, and sometimes we need a neutral, supportive guide to help us navigate conflict, rebuild trust, and rediscover why we chose each other. Our couples therapists create a balanced space where both voices are equally heard.',
  details: [
  'Communication breakdown & conflict resolution',
  'Trust repair after infidelity',
  'Intimacy and emotional disconnection',
  'Pre-marital and relationship readiness',
  'Blended families and co-parenting',
  'Long-distance relationship challenges'],

  duration: '75 minutes per session',
  frequency: 'Weekly sessions recommended',
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_131f5c607-1772866276753.png",
  imageAlt: 'Couple sitting together in a bright therapy room, relaxed and open body language, warm afternoon light',
  icon: 'HeartIcon',
  reverse: true
},
{
  id: 'group',
  label: 'Group Sessions',
  title: 'Healing in community',
  description:
  'There is profound power in knowing you are not alone. Our small, carefully facilitated group sessions bring together people facing similar challenges — offering shared understanding, mutual support, and collective healing in a safe, guided environment.',
  details: [
  'Anxiety support groups',
  'Grief and loss circles',
  'Mindfulness and stress reduction',
  'Social anxiety and connection',
  'Women\'s and men\'s wellbeing groups',
  'Young adults transition groups'],

  duration: '90 minutes per session',
  frequency: 'Weekly group meetings',
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_1d1b2cd36-1772261775726.png",
  imageAlt: 'Small group of adults in a circle in a bright room, engaged and relaxed, warm community atmosphere with soft lighting',
  icon: 'UserGroupIcon',
  reverse: false
}];


export default function ServicesDetail() {
  return (
    <section className="py-24 bg-background">
      <div className="w-full px-6 md:px-12 lg:px-20 space-y-32">
        {services.map((service, index) =>
        <div
          key={service.id}
          data-aos={service.reverse ? 'fade-left' : 'fade-right'}
          data-aos-duration="1000"
          data-aos-delay="100"
          className={`flex flex-col ${
          service.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-16 items-start`
          }>
          
            {/* Image */}
            <div className="w-full lg:w-1/2">
              <div
              data-aos="zoom-in"
              data-aos-duration="900"
              data-aos-delay="200"
              className="relative rounded-4xl overflow-hidden aspect-[4/3] group">
              
                <AppImage
                src={service.image}
                alt={service.imageAlt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                <div className="absolute top-5 left-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-foreground">
                    <Icon name={service.icon as any} size={14} className="text-primary" />
                    {service.label}
                  </span>
                </div>
              </div>

              {/* Session info strip */}
              <div
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="400"
              className="mt-4 grid grid-cols-2 gap-3">
              
                <div className="bg-card rounded-2xl border border-border p-4 flex items-center gap-3">
                  <Icon name="ClockIcon" size={18} className="text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="text-sm font-semibold text-foreground">{service.duration}</p>
                  </div>
                </div>
                <div className="bg-card rounded-2xl border border-border p-4 flex items-center gap-3">
                  <Icon name="CalendarDaysIcon" size={18} className="text-accent flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Frequency</p>
                    <p className="text-sm font-semibold text-foreground">{service.frequency}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between">
              <div>
                <p
                data-aos="fade-up"
                data-aos-duration="700"
                className="section-label mb-4">
                
                  {service.label}
                </p>
                <h2
                data-aos="fade-up"
                data-aos-duration="900"
                data-aos-delay="100"
                className="font-display text-3xl md:text-4xl font-light text-foreground tracking-tight leading-tight mb-5">
                
                  {service.title}
                </h2>
                <p
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="200"
                className="text-muted-foreground leading-relaxed mb-8">
                
                  {service.description}
                </p>

                {/* What we address */}
                <div
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="300">
                
                  <p className="text-sm font-semibold text-foreground mb-4">We can help with:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                    {service.details.map((item, i) =>
                  <li
                    key={i}
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay={`${300 + i * 50}`}
                    className="flex items-start gap-2 text-sm text-muted-foreground">
                    
                        <Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                  )}
                  </ul>
                </div>

                <div
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="500">
                
                  <Link
                  href="/book-an-appointment"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white bg-primary rounded-full transition-all duration-500 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5">
                  
                    <Icon name="CalendarDaysIcon" size={16} className="text-white" />
                    Book This Service
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>);

}