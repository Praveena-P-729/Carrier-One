import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import StudentLayout from '../layouts/StudentLayout';
import RecruiterLayout from '../layouts/RecruiterLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public Pages
import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import FeaturesPage from '../pages/public/FeaturesPage';
import ExplorePage from '../pages/public/ExplorePage';
import OpportunityDetailPage from '../pages/public/OpportunityDetailPage';
import ContactPage from '../pages/public/ContactPage';

// Portal Authentication Pages
import PortalSelectionPage from '../pages/auth/PortalSelectionPage';
import StudentLoginPage from '../pages/auth/StudentLoginPage';
import StudentRegisterPage from '../pages/auth/StudentRegisterPage';
import RecruiterLoginPage from '../pages/auth/RecruiterLoginPage';
import RecruiterRegisterPage from '../pages/auth/RecruiterRegisterPage';

// Student Portal Pages
import StudentDashboard from '../pages/dashboard/StudentDashboard';
import ApplicationsPage from '../pages/student/ApplicationsPage';
import StudentProfilePage from '../pages/student/StudentProfilePage';
import SavedOpportunitiesPage from '../pages/student/SavedOpportunitiesPage';
import SkillAnalysisPage from '../pages/student/SkillAnalysisPage';
import StudentSettingsPage from '../pages/student/StudentSettingsPage';

// Recruiter Portal Pages
import RecruiterDashboard from '../pages/dashboard/RecruiterDashboard';
import PostOpportunityPage from '../pages/recruiter/PostOpportunityPage';
import RecruiterPipelinePage from '../pages/recruiter/RecruiterPipelinePage';
import ManageOpportunitiesPage from '../pages/recruiter/ManageOpportunitiesPage';
import CompanyProfilePage from '../pages/recruiter/CompanyProfilePage';

// Admin Pages
import AdminDashboard from '../pages/dashboard/AdminDashboard';

// Route Guards
import ProtectedRoute from './ProtectedRoute';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages wrapped in MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/opportunities/:id" element={<OpportunityDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Portal Selection Landing Pages */}
        <Route path="/portal-select" element={<PortalSelectionPage />} />
        <Route path="/login" element={<PortalSelectionPage />} />
        <Route path="/register" element={<PortalSelectionPage />} />

        {/* Dedicated Student Auth Experience */}
        <Route path="/student/login" element={<StudentLoginPage />} />
        <Route path="/student/register" element={<StudentRegisterPage />} />

        {/* Dedicated Hiring Team Auth Experience */}
        <Route path="/recruiter/login" element={<RecruiterLoginPage />} />
        <Route path="/recruiter/register" element={<RecruiterRegisterPage />} />
      </Route>

      {/* STUDENT PORTAL (Protected to STUDENT & ADMIN) */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student', 'admin']}>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="saved" element={<SavedOpportunitiesPage />} />
        <Route path="applications" element={<ApplicationsPage />} />
        <Route path="skills" element={<SkillAnalysisPage />} />
        <Route path="profile" element={<StudentProfilePage />} />
        <Route path="resumes" element={<StudentProfilePage />} />
        <Route path="settings" element={<StudentSettingsPage />} />
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* HIRING TEAM / RECRUITER PORTAL (Protected to RECRUITER & ADMIN) */}
      <Route
        path="/recruiter"
        element={
          <ProtectedRoute allowedRoles={['recruiter', 'admin']}>
            <RecruiterLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<RecruiterDashboard />} />
        <Route path="manage-opportunities" element={<ManageOpportunitiesPage />} />
        <Route path="post-opportunity" element={<PostOpportunityPage />} />
        <Route path="applications" element={<RecruiterPipelinePage />} />
        <Route path="applicants" element={<RecruiterPipelinePage />} />
        <Route path="pipeline" element={<RecruiterPipelinePage />} />
        <Route path="company-profile" element={<CompanyProfilePage />} />
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* ADMIN CONSOLE (Protected to ADMIN) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="admin" element={<AdminDashboard />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Backwards compatibility redirects */}
      <Route path="/dashboard/student" element={<Navigate to="/student/dashboard" replace />} />
      <Route path="/dashboard/recruiter" element={<Navigate to="/recruiter/dashboard" replace />} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
