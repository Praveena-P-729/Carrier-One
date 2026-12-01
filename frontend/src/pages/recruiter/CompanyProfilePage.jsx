import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Globe, 
  MapPin, 
  Users, 
  Briefcase, 
  Mail, 
  Phone, 
  Save, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import recruiterService from '../../services/recruiterService';
import LoadingState from '../../components/common/LoadingState';

export const CompanyProfilePage = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    full_name: '',
    job_title: '',
    work_email: '',
    phone: '',
    organization_name: '',
    organization_website: '',
    industry: 'Technology & Software',
    company_size: '50-250 employees',
    location: '',
    about: '',
  });

  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const res = await recruiterService.getProfile();
        if (res && res.profile) {
          const p = res.profile;
          setFormData({
            full_name: p.full_name || '',
            job_title: p.job_title || '',
            work_email: p.work_email || '',
            phone: p.phone || '',
            organization_name: p.organization_name || '',
            organization_website: p.organization_website || '',
            industry: p.company?.industry || 'Technology & Software',
            company_size: p.company?.company_size || '50-250 employees',
            location: p.company?.location || '',
            about: p.company?.description || '',
          });
          setIsVerified(!!p.company?.is_verified);
        }
      } catch (err) {
        console.error('Failed to load recruiter profile:', err);
        setErrorMsg('Could not fetch organization profile from server.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await recruiterService.updateProfile({
        full_name: formData.full_name,
        job_title: formData.job_title,
        work_email: formData.work_email,
        phone: formData.phone,
        organization_name: formData.organization_name,
        organization_website: formData.organization_website,
      });
      setSuccessMsg('Company & Recruiter credentials saved successfully.');
    } catch (err) {
      console.error('Update profile error:', err);
      setErrorMsg('Failed to update company credentials. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Employer Profile & Identity</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
            Company Organization Studio
          </h1>
          <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
            Configure your official corporate branding, recruiter credentials, and verified employer status.
          </p>
        </div>

        {/* Verification Pill */}
        <div className="shrink-0">
          {isVerified ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#39796F]/10 border border-[#39796F]/20 text-[#39796F] text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#39796F]" />
              <span>Verified Employer</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#D58B70]/10 border border-[#D58B70]/20 text-[#D58B70] text-xs font-semibold">
              <Clock className="w-4 h-4 text-[#D58B70]" />
              <span>Verification Pending Review</span>
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <LoadingState message="Retrieving organization records..." type="skeleton" rows={4} />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {successMsg && (
            <div className="p-4 rounded-[8px] bg-[#F0F7F6] border border-[#39796F]/20 text-[#39796F] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 rounded-[8px] bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              {/* Organization Information Card */}
              <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
                <div className="border-b border-[#E7E5DF] pb-3">
                  <h2 className="text-base font-bold text-[#243447]">
                    Company Information
                  </h2>
                  <p className="text-xs text-[#737B83] mt-0.5">
                    Visible to students and job candidates across all posted opportunities.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Company Legal / Brand Name *
                    </label>
                    <input
                      type="text"
                      name="organization_name"
                      required
                      value={formData.organization_name}
                      onChange={handleChange}
                      placeholder="e.g. Acme Technologies Inc."
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Company Website URL *
                    </label>
                    <input
                      type="url"
                      name="organization_website"
                      required
                      value={formData.organization_website}
                      onChange={handleChange}
                      placeholder="https://acme.com"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Primary Industry
                    </label>
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    >
                      <option value="Technology & Software">Technology & Software</option>
                      <option value="Financial Services & Fintech">Financial Services & Fintech</option>
                      <option value="Healthcare & Life Sciences">Healthcare & Life Sciences</option>
                      <option value="E-Commerce & Retail">E-Commerce & Retail</option>
                      <option value="Manufacturing & Engineering">Manufacturing & Engineering</option>
                      <option value="Consulting & Professional Services">Consulting & Professional Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Company Size
                    </label>
                    <select
                      name="company_size"
                      value={formData.company_size}
                      onChange={handleChange}
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    >
                      <option value="1-10 employees (Seed Startup)">1-10 employees (Seed Startup)</option>
                      <option value="11-50 employees (Early Growth)">11-50 employees (Early Growth)</option>
                      <option value="50-250 employees (Scale-up)">50-250 employees (Scale-up)</option>
                      <option value="250-1000 employees (Mid-Market)">250-1000 employees (Mid-Market)</option>
                      <option value="1000+ employees (Enterprise)">1000+ employees (Enterprise)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Headquarters / Office Locations
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. San Francisco, CA / Bengaluru, India"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    About the Organization
                  </label>
                  <textarea
                    rows={4}
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    placeholder="Describe your organization's mission, culture, and core engineering philosophy..."
                    className="w-full p-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Recruiter Representative Card */}
              <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
                <div className="border-b border-[#E7E5DF] pb-3">
                  <h2 className="text-base font-bold text-[#243447]">
                    Recruiter Representative Contact
                  </h2>
                  <p className="text-xs text-[#737B83] mt-0.5">
                    Primary hiring contact point attached to candidate communications.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      required
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Job Title / Role *
                    </label>
                    <input
                      type="text"
                      name="job_title"
                      required
                      value={formData.job_title}
                      onChange={handleChange}
                      placeholder="e.g. Senior University Recruiter"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="work_email"
                      required
                      value={formData.work_email}
                      onChange={handleChange}
                      placeholder="sarah@acme.com"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 019-2834"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="h-[42px] px-6 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-xs font-semibold transition inline-flex items-center gap-2 shadow-sm disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5 text-[#D58B70]" />
                  <span>{saving ? 'Saving...' : 'Save Organization Profile'}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Live Preview Card */}
            <div className="space-y-4">
              <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#737B83] mb-3">
                  Student View Preview
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-[8px] bg-[#243447] text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-sm">
                    {formData.organization_name?.charAt(0) || 'C'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#243447] truncate">
                      {formData.organization_name || 'Organization Name'}
                    </h3>
                    <p className="text-xs text-[#737B83] truncate">
                      {formData.industry}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E7E5DF] space-y-2 text-xs text-[#737B83]">
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-[#39796F]" />
                    <span>{formData.company_size}</span>
                  </div>
                  {formData.organization_website && (
                    <div className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-[#39796F]" />
                      <a
                        href={formData.organization_website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#39796F] hover:underline truncate"
                      >
                        {formData.organization_website}
                      </a>
                    </div>
                  )}
                  {formData.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#39796F]" />
                      <span className="truncate">{formData.location}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-[#E7E5DF]">
                  <p className="text-[11px] text-[#737B83] leading-relaxed line-clamp-3">
                    {formData.about || 'Company culture overview and description will be displayed here on candidate evaluation sheets.'}
                  </p>
                </div>
              </div>

              {/* Verification Info Box */}
              <div className="bg-[#F0F7F6] rounded-[12px] p-4 border border-[#39796F]/20 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#243447]">
                  <ShieldCheck className="w-4 h-4 text-[#39796F]" />
                  <span>Why Employer Verification?</span>
                </div>
                <p className="text-[#737B83] mt-1 text-[11px] leading-relaxed">
                  Verified organizations receive a distinct badge on all student opportunity cards, boosting candidate application trust and conversion rates by over 60%.
                </p>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default CompanyProfilePage;
