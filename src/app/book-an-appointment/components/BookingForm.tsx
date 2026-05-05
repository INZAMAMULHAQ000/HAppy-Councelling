'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const serviceOptions = [
  { value: '', label: 'Select a service...' },
  { value: 'individual', label: 'Individual Counselling' },
  { value: 'couples', label: 'Couples Therapy' },
  { value: 'group', label: 'Group Sessions' },
  { value: 'unsure', label: "I\'m not sure yet — help me decide" },
];

const timePreferences = [
  { value: '', label: 'Preferred time...' },
  { value: 'morning', label: 'Morning (9am – 12pm)' },
  { value: 'afternoon', label: 'Afternoon (12pm – 5pm)' },
  { value: 'evening', label: 'Evening (5pm – 8pm)' },
];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  timePreference: string;
  sessionType: string;
  message: string;
  consent: boolean;
}

export default function BookingForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    preferredDate: '',
    timePreference: '',
    sessionType: 'online',
    message: '',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock submit handler — connect to backend/API here
    await new Promise((res) => setTimeout(res, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    'w-full px-5 py-3.5 rounded-2xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-400';

  const labelClass = 'block text-xs font-semibold text-foreground mb-1.5 tracking-wide';

  if (submitted) {
    return (
      <section className="py-24 bg-background">
        <div className="w-full px-6 md:px-12 lg:px-20 text-center">
          <div
            data-aos="zoom-in"
            data-aos-duration="900"
            className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8"
          >
            <Icon name="CheckCircleIcon" size={40} className="text-primary" />
          </div>
          <h2
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="font-display text-4xl font-light text-foreground mb-4"
          >
            Thank you, {formData.firstName}.
          </h2>
          <p
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
            className="text-muted-foreground leading-relaxed text-lg mb-8"
          >
            We have received your request and will be in touch within 24 hours 
            to confirm your appointment. In the meantime, be gentle with yourself.
          </p>
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="300"
            className="bg-primary/10 border border-primary/20 rounded-3xl p-6"
          >
            <p className="text-sm text-primary italic font-medium">
              "You don't have to have it all figured out. Taking this step is already an act of courage."
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-background">
      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="text-center mb-14">
          <p
            data-aos="fade-down"
            data-aos-duration="700"
            className="section-label mb-4"
          >
            Booking Form
          </p>
          <h2
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="font-display text-4xl font-light text-foreground tracking-tight mb-4"
          >
            Tell us a little about yourself
          </h2>
          <p
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
            className="text-muted-foreground leading-relaxed"
          >
            Only share what feels comfortable. We'll guide the rest.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card rounded-5xl border border-border p-8 md:p-12 shadow-sm space-y-8"
        >
          {/* Name row */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              <label htmlFor="firstName" className={labelClass}>First Name *</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                placeholder="Your first name"
                value={formData.firstName}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="lastName" className={labelClass}>Last Name</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Your last name"
                value={formData.lastName}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          {/* Contact row */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="80"
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              <label htmlFor="email" className={labelClass}>Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="(555) 000-0000"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          {/* Service */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="120"
          >
            <label htmlFor="service" className={labelClass}>Service Interested In</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={inputClass}
            >
              {serviceOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Date + Time */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="160"
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              <label htmlFor="preferredDate" className={labelClass}>Preferred Date</label>
              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                value={formData.preferredDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="timePreference" className={labelClass}>Preferred Time</label>
              <select
                id="timePreference"
                name="timePreference"
                value={formData.timePreference}
                onChange={handleChange}
                className={inputClass}
              >
                {timePreferences.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Session type */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="200"
          >
            <p className={labelClass}>Session Format</p>
            <div className="flex gap-4 mt-2">
              {[
                { value: 'online', label: 'Online (Video)', icon: 'VideoCameraIcon' },
                { value: 'in-person', label: 'In-Person', icon: 'BuildingOfficeIcon' },
                { value: 'phone', label: 'Phone Call', icon: 'PhoneIcon' },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border cursor-pointer transition-all duration-400 ${
                    formData.sessionType === option.value
                      ? 'border-primary bg-primary/10 text-primary' :'border-border bg-background text-muted-foreground hover:border-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="sessionType"
                    value={option.value}
                    checked={formData.sessionType === option.value}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <Icon name={option.icon as any} size={20} className={formData.sessionType === option.value ? 'text-primary' : 'text-muted-foreground'} />
                  <span className="text-xs font-medium text-center">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Message */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="240"
          >
            <label htmlFor="message" className={labelClass}>
              What brings you here today?{' '}
              <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Share as much or as little as you feel comfortable with. Even a few words help us prepare to support you well..."
              value={formData.message}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Consent */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="280"
          >
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="mt-1 w-4 h-4 rounded accent-primary flex-shrink-0"
                required
              />
              <span className="text-xs text-muted-foreground leading-relaxed">
                I understand that the information I share will be kept strictly confidential 
                and used only to facilitate my appointment. I consent to being contacted 
                via the email or phone number provided.
              </span>
            </label>
          </div>

          {/* Submit */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="320"
          >
            <button
              type="submit"
              disabled={loading || !formData.consent}
              className="w-full inline-flex items-center justify-center gap-3 px-8 py-5 text-sm font-semibold text-white bg-primary rounded-full transition-all duration-500 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending your request...
                </>
              ) : (
                <>
                  <Icon name="PaperAirplaneIcon" size={18} className="text-white" />
                  Send My Appointment Request
                </>
              )}
            </button>
            <p className="text-xs text-center text-muted-foreground mt-4">
              We respond within 24 hours · No commitment required
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}