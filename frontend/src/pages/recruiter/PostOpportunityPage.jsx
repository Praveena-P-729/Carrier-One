import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Briefcase, 
  MapPin, 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  X, 
  Send, 
  Loader2 
} from 'lucide-react';
import opportunityService from '../../services/opportunityService';

export default function PostOpportunityPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    opportunity_type: 'full_time',
    work_mode: 'hybrid',
    location: 'Bangalore, India',
    salary_or_stipend: '₹10,00,000 - ₹14,00,000 LPA',
    description: '',
    min_experience_years: 0,
    max_experience_years: 2,
    eligible_degrees: ['B.Tech', 'B.E.', 'MCA'],
    eligible_departments: ['Computer Science', 'Information Technology'],
    eligible_graduation_years: [2025, 2026],
    required_skills: ['Python', 'FastAPI', 'React'],
    preferred_skills: ['Docker', 'PostgreSQL'],
    responsibilities: [
      'Build, test, and ship full-stack web features.',
      'Collaborate with product designers and engineering leadership.',
    ],
  });

  const [newSkill, setNewSkill] = useState('');
  const [newDegree, setNewDegree] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Please provide a title and detailed role description.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await opportunityService.createOpportunity(formData);
      navigate('/recruiter/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to post opportunity.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    if (!formData.required_skills.includes(newSkill.trim())) {
      setFormData({ ...formData, required_skills: [...formData.required_skills, newSkill.trim()] });
    }
    setNewSkill('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#243447] tracking-tight">Post a Career Opportunity</h1>
        <p className="text-xs text-[#737B83] mt-1">
          Publish verified job postings or internships with transparent eligibility criteria for campus talent.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-[12px] p-5 sm:p-7 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-6">
        {error && (
          <div className="p-3 rounded-[8px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#C27357] text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#D58B70] shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 1. Basic Info */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#39796F] flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span>1. Position Overview</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-[#252B32] mb-1.5">Opportunity Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Junior Full-Stack Engineer"
                className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#252B32] mb-1.5">Opportunity Type</label>
              <select
                value={formData.opportunity_type}
                onChange={(e) => setFormData({ ...formData, opportunity_type: e.target.value })}
                className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
              >
                <option value="full_time">Full-Time</option>
                <option value="internship">Internship</option>
                <option value="entry_level">Entry Level</option>
                <option value="graduate_trainee">Graduate Trainee</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#252B32] mb-1.5">Work Mode</label>
              <select
                value={formData.work_mode}
                onChange={(e) => setFormData({ ...formData, work_mode: e.target.value })}
                className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
              >
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="on_site">On-Site</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#252B32] mb-1.5">Primary Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Bangalore, India"
                className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#252B32] mb-1.5">Compensation / Stipend</label>
              <input
                type="text"
                value={formData.salary_or_stipend}
                onChange={(e) => setFormData({ ...formData, salary_or_stipend: e.target.value })}
                placeholder="e.g. ₹8,00,000 - ₹12,00,000 LPA"
                className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-[#252B32] mb-1.5">Role Description *</label>
              <textarea
                rows={4}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the mission of this role and the problems the candidate will solve..."
                className="w-full p-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
              />
            </div>
          </div>
        </div>

        {/* 2. Eligibility Engine Constraints */}
        <div className="space-y-4 pt-4 border-t border-[#E7E5DF]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#39796F] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>2. Deterministic Eligibility Criteria</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-medium text-[#252B32] mb-1.5">Required Skills (Mandatory for Eligibility Match)</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Python, React, SQL..."
                  className="flex-1 h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="h-[42px] px-5 bg-[#243447] text-white rounded-[8px] font-semibold text-xs hover:bg-[#1D2A3A] transition"
                >
                  Add Skill
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {formData.required_skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-[#F0F7F6] text-[#39796F] border border-[#DCEEED] rounded-[6px] font-semibold text-xs flex items-center gap-1"
                  >
                    <span>{s}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          required_skills: formData.required_skills.filter((sk) => sk !== s),
                        })
                      }
                      className="text-[#737B83] hover:text-[#C27357]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-[#E7E5DF] flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="h-[42px] px-6 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] disabled:opacity-50 text-white text-sm font-semibold transition flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Publishing Opportunity...</span>
              </>
            ) : (
              <>
                <span>Publish to CareerOne</span>
                <Send className="w-3.5 h-3.5 text-[#D58B70]" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
