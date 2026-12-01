import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, HelpCircle } from 'lucide-react';

export const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const faqs = [
    {
      q: 'Who can register on CareerOne?',
      a: 'Any college undergraduate, postgraduate, recent pass-out graduate, as well as institutional recruiters and hiring managers.'
    },
    {
      q: 'Is CareerOne free for students?',
      a: 'Yes, searching, discovering opportunities, verifying eligibility, and maintaining your verified profile is completely free.'
    },
    {
      q: 'How are recruiter accounts verified?',
      a: 'Recruiters must register with an authentic corporate or institutional email. Organizations undergo moderation before job postings go live.'
    },
    {
      q: 'How does eligibility calculation work?',
      a: 'CareerOne deterministically matches your verified academic background (degree, department, GPA, graduation year) against opportunity criteria in real-time.'
    }
  ];

  return (
    <div className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#39796F]">
          Support & Inquiries
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#243447] tracking-tight mt-1">
          Get in Touch with the CareerOne Team
        </h1>
        <p className="text-sm text-[#737B83] mt-2">
          Have questions regarding institution partnerships, recruiter onboarding, or technical issues? We are here to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)] flex items-start gap-4">
            <div className="w-10 h-10 rounded-[8px] bg-[#39796F]/10 text-[#39796F] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#243447]">Email Support</h3>
              <p className="text-xs text-[#737B83] mt-0.5">Response within 24 business hours</p>
              <a href="mailto:support@careerone.com" className="text-xs font-semibold text-[#39796F] hover:underline mt-1 block">
                support@careerone.com
              </a>
            </div>
          </div>

          <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)] flex items-start gap-4">
            <div className="w-10 h-10 rounded-[8px] bg-[#243447]/10 text-[#243447] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#243447]">Direct Hotline</h3>
              <p className="text-xs text-[#737B83] mt-0.5">Mon–Fri from 9am to 6pm IST</p>
              <span className="text-xs font-semibold text-[#252B32] mt-1 block">
                +91 (080) 4123-4567
              </span>
            </div>
          </div>

          <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)] flex items-start gap-4">
            <div className="w-10 h-10 rounded-[8px] bg-[#D58B70]/15 text-[#D58B70] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#243447]">Headquarters</h3>
              <p className="text-xs text-[#737B83] mt-0.5 leading-relaxed">
                CareerOne Tech Park, Sector 4<br />
                HSR Layout, Bengaluru 560102
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 p-6 sm:p-7 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
          <h2 className="text-xl font-bold text-[#243447] mb-1.5">Send us a Message</h2>
          <p className="text-xs text-[#737B83] mb-6">
            Fill out the form below and an engineering or support lead will reach out to you.
          </p>

          {submitted ? (
            <div className="p-5 rounded-[8px] bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-sm font-bold">Message Delivered</h4>
                <p className="text-xs mt-0.5 text-emerald-700">
                  Thank you for contacting CareerOne. We will respond to your inquiry shortly.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="e.g. Aarav Sharma"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="aarav@college.edu"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                  placeholder="e.g. Recruiter Onboarding Inquiry"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                  Message Content *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 h-[42px] px-6 rounded-[8px] font-semibold text-xs text-white bg-[#243447] hover:bg-[#1D2A3A] shadow-sm transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-2 mb-6 justify-center">
          <HelpCircle className="w-5 h-5 text-[#39796F]" />
          <h2 className="text-xl font-bold text-[#243447]">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
              <h3 className="text-sm font-bold text-[#243447] mb-1.5">{faq.q}</h3>
              <p className="text-xs text-[#737B83] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
