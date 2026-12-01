import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Lock, 
  Bell, 
  Shield, 
  Eye, 
  EyeOff, 
  Check, 
  AlertTriangle,
  Mail,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const StudentSettingsPage = () => {
  const { user } = useAuth();
  
  // Notification states
  const [notifications, setNotifications] = useState({
    jobAlerts: true,
    applicationUpdates: true,
    recruiterMessages: true,
    weeklyDigest: false,
  });

  // Privacy states
  const [privacy, setPrivacy] = useState({
    visibleToRecruiters: true,
    shareAcademicGpa: true,
    anonymousApplications: false,
  });

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Active section tab
  const [activeTab, setActiveTab] = useState('notifications');

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePrivacyToggle = (key) => {
    setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess(false);

    if (!currentPassword) {
      setPasswordError('Please provide your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setSavingPassword(true);
    setTimeout(() => {
      setSavingPassword(false);
      setPasswordSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
          <Settings className="w-3.5 h-3.5" />
          <span>Account Preferences</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
          Student Settings & Privacy
        </h1>
        <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
          Manage your communication preferences, login security credentials, and visibility to verified hiring teams.
        </p>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-[#E7E5DF]">
          {[
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'security', label: 'Security & Password', icon: Lock },
            { id: 'privacy', label: 'Visibility & Privacy', icon: Shield },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`h-[38px] px-4 rounded-[8px] text-xs font-semibold inline-flex items-center gap-2 transition ${
                  isActive
                    ? 'bg-[#243447] text-white shadow-sm'
                    : 'bg-[#F7F6F2] hover:bg-[#E7E5DF] text-[#737B83] hover:text-[#252B32]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-6">
          <div>
            <h2 className="text-base font-bold text-[#243447]">
              Communication & Alert Preferences
            </h2>
            <p className="text-xs text-[#737B83] mt-0.5">
              Control the notifications you receive on CareerOne and via email.
            </p>
          </div>

          <div className="space-y-4 divide-y divide-[#E7E5DF]">
            <div className="flex items-center justify-between pt-4 first:pt-0">
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  New Opportunity Alerts
                </p>
                <p className="text-[11px] text-[#737B83]">
                  Receive notifications when a new job or internship matches your degree, department, and skills.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNotificationToggle('jobAlerts')}
                className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                  notifications.jobAlerts ? 'bg-[#39796F]' : 'bg-[#E7E5DF]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    notifications.jobAlerts ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  Application Status Changes
                </p>
                <p className="text-[11px] text-[#737B83]">
                  Immediate updates when your application status moves to Review, Shortlisted, Interview, or Decision.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNotificationToggle('applicationUpdates')}
                className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                  notifications.applicationUpdates ? 'bg-[#39796F]' : 'bg-[#E7E5DF]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    notifications.applicationUpdates ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  Recruiter Outreach Messages
                </p>
                <p className="text-[11px] text-[#737B83]">
                  Get alerted when verified corporate hiring teams reach out regarding an open position.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNotificationToggle('recruiterMessages')}
                className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                  notifications.recruiterMessages ? 'bg-[#39796F]' : 'bg-[#E7E5DF]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    notifications.recruiterMessages ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  Weekly Career & Skill Digest
                </p>
                <p className="text-[11px] text-[#737B83]">
                  Summary of newly posted roles in your discipline and top trending skills across employers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNotificationToggle('weeklyDigest')}
                className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                  notifications.weeklyDigest ? 'bg-[#39796F]' : 'bg-[#E7E5DF]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    notifications.weeklyDigest ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Security */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-6">
          <div>
            <h2 className="text-base font-bold text-[#243447]">
              Password & Authentication Security
            </h2>
            <p className="text-xs text-[#737B83] mt-0.5">
              Ensure your account is protected with strong credentials.
            </p>
          </div>

          <div className="p-4 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#243447] border border-[#E7E5DF]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  Primary Account Email
                </p>
                <p className="text-[11px] text-[#737B83]">{user?.email}</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-[6px] bg-[#39796F]/10 text-[#39796F] text-[11px] font-semibold border border-[#39796F]/20">
              Verified
            </span>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
            {passwordSuccess && (
              <div className="p-3 rounded-[8px] bg-[#F0F7F6] border border-[#39796F]/20 text-[#39796F] text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Your password has been successfully updated.</span>
              </div>
            )}
            {passwordError && (
              <div className="p-3 rounded-[8px] bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737B83] hover:text-[#252B32]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                New Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                placeholder="At least 8 characters"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                Confirm New Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                placeholder="Re-enter new password"
              />
            </div>

            <button
              type="submit"
              disabled={savingPassword}
              className="h-[42px] px-6 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-xs font-semibold transition inline-flex items-center gap-2 shadow-sm disabled:opacity-50"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{savingPassword ? 'Updating...' : 'Update Password'}</span>
            </button>
          </form>
        </div>
      )}

      {/* Tab 3: Privacy */}
      {activeTab === 'privacy' && (
        <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-6">
          <div>
            <h2 className="text-base font-bold text-[#243447]">
              Profile Privacy & Recruiter Visibility
            </h2>
            <p className="text-xs text-[#737B83] mt-0.5">
              Decide how your profile and credentials appear to corporate hiring teams.
            </p>
          </div>

          <div className="space-y-4 divide-y divide-[#E7E5DF]">
            <div className="flex items-center justify-between pt-4 first:pt-0">
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  Recruiter Discovery Visibility
                </p>
                <p className="text-[11px] text-[#737B83]">
                  Allow verified recruiters on CareerOne to discover your profile in candidate searches based on skills.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handlePrivacyToggle('visibleToRecruiters')}
                className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                  privacy.visibleToRecruiters ? 'bg-[#39796F]' : 'bg-[#E7E5DF]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    privacy.visibleToRecruiters ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  Display Academic CGPA on Profile
                </p>
                <p className="text-[11px] text-[#737B83]">
                  Show your verified CGPA during eligibility reviews. (Turning this off may cause automated eligibility to flag as unknown).
                </p>
              </div>
              <button
                type="button"
                onClick={() => handlePrivacyToggle('shareAcademicGpa')}
                className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                  privacy.shareAcademicGpa ? 'bg-[#39796F]' : 'bg-[#E7E5DF]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    privacy.shareAcademicGpa ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="mt-8 pt-6 border-t border-rose-200">
            <h3 className="text-xs font-bold text-rose-700 uppercase tracking-wider">
              Account Management Zone
            </h3>
            <div className="mt-3 p-4 rounded-[8px] bg-rose-50/50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#252B32]">
                  Deactivate CareerOne Student Profile
                </p>
                <p className="text-[11px] text-[#737B83]">
                  Temporarily withdraw your applications and pause recruiter notifications.
                </p>
              </div>
              <button
                type="button"
                onClick={() => alert('Account deactivation requested. Our support team will process this.')}
                className="h-[38px] px-4 rounded-[8px] border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 text-xs font-semibold transition shrink-0 inline-flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Deactivate</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentSettingsPage;
