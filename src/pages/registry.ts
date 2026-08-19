import type { PageCategory } from './pageTypes'
import website_home from './website/home'
import website_features from './website/features'
import website_pricing from './website/pricing'
import website_about_us from './website/about-us'
import website_contact_us from './website/contact-us'
import website_blog from './website/blog'
import website_blog_details from './website/blog-details'
import website_faqs from './website/faqs'
import website_privacy_policy from './website/privacy-policy'
import website_terms_and_conditions from './website/terms-and-conditions'
import auth_login from './auth/login'
import auth_register from './auth/register'
import auth_choose_role from './auth/choose-role'
import auth_forgot_password from './auth/forgot-password'
import auth_reset_password from './auth/reset-password'
import auth_verify_email from './auth/verify-email'
import auth_two_factor_authentication from './auth/two-factor-authentication'
import auth_account_setup from './auth/account-setup'
import hr_dashboard from './hr/dashboard'
import hr_company_profile from './hr/company-profile'
import hr_team_management from './hr/team-management'
import hr_hr_profile from './hr/hr-profile'
import hr_create_job from './hr/create-job'
import hr_edit_job from './hr/edit-job'
import hr_job_listings from './hr/job-listings'
import hr_job_details from './hr/job-details'
import hr_candidate_applications from './hr/candidate-applications'
import hr_candidate_profile from './hr/candidate-profile'
import hr_resume_viewer from './hr/resume-viewer'
import hr_ai_resume_analysis from './hr/ai-resume-analysis'
import hr_candidate_ranking from './hr/candidate-ranking'
import hr_interview_scheduler from './hr/interview-scheduler'
import hr_interview_results from './hr/interview-results'
import hr_coding_test_dashboard from './hr/coding-test-dashboard'
import hr_recruitment_analytics from './hr/recruitment-analytics'
import hr_calendar from './hr/calendar'
import hr_messages from './hr/messages'
import hr_notifications from './hr/notifications'
import ai_resume_parser from './ai/resume-parser'
import ai_ats_score_report from './ai/ats-score-report'
import ai_ai_candidate_matching from './ai/ai-candidate-matching'
import ai_ai_skill_gap_analysis from './ai/ai-skill-gap-analysis'
import ai_ai_interview_chatbot from './ai/ai-interview-chatbot'
import ai_live_video_interview from './ai/live-video-interview'
import ai_speech_analysis from './ai/speech-analysis'
import ai_interview_transcript from './ai/interview-transcript'
import ai_coding_assessment from './ai/coding-assessment'
import ai_ai_coding_evaluation from './ai/ai-coding-evaluation'
import ai_recruitment_insights from './ai/recruitment-insights'
import ai_ai_report_generator from './ai/ai-report-generator'
import candidate_candidate_dashboard from './candidate/candidate-dashboard'
import candidate_profile from './candidate/profile'
import candidate_edit_profile from './candidate/edit-profile'
import candidate_upload_resume from './candidate/upload-resume'
import candidate_resume_history from './candidate/resume-history'
import candidate_job_search from './candidate/job-search'
import candidate_job_details from './candidate/job-details'
import candidate_saved_jobs from './candidate/saved-jobs'
import candidate_applied_jobs from './candidate/applied-jobs'
import candidate_application_status from './candidate/application-status'
import candidate_interview_schedule from './candidate/interview-schedule'
import candidate_coding_test from './candidate/coding-test'
import candidate_interview_feedback from './candidate/interview-feedback'
import candidate_notifications from './candidate/notifications'
import candidate_settings from './candidate/settings'
import communication_inbox from './communication/inbox'
import communication_chat_with_recruiter from './communication/chat-with-recruiter'
import communication_ai_career_assistant from './communication/ai-career-assistant'
import communication_email_templates from './communication/email-templates'
import communication_interview_invitations from './communication/interview-invitations'
import communication_offer_letter from './communication/offer-letter'
import reports_hiring_funnel from './reports/hiring-funnel'
import reports_candidate_analytics from './reports/candidate-analytics'
import reports_department_analytics from './reports/department-analytics'
import reports_ai_hiring_reports from './reports/ai-hiring-reports'
import reports_export_reports from './reports/export-reports'
import reports_audit_logs from './reports/audit-logs'
import admin_admin_dashboard from './admin/admin-dashboard'
import admin_companies from './admin/companies'
import admin_recruiters from './admin/recruiters'
import admin_candidates from './admin/candidates'
import admin_subscription_plans from './admin/subscription-plans'
import admin_payments from './admin/payments'
import admin_revenue_dashboard from './admin/revenue-dashboard'
import admin_ai_usage from './admin/ai-usage'
import admin_api_management from './admin/api-management'
import admin_user_roles_and_permissions from './admin/user-roles-and-permissions'
import admin_security_settings from './admin/security-settings'
import admin_system_logs from './admin/system-logs'
import admin_support_tickets from './admin/support-tickets'
import admin_cms_management from './admin/cms-management'
import admin_platform_settings from './admin/platform-settings'
import billing_plans from './billing/plans'
import billing_billing from './billing/billing'
import billing_payment_history from './billing/payment-history'
import billing_invoices from './billing/invoices'
import billing_usage_statistics from './billing/usage-statistics'
import miscellaneous_help_center from './miscellaneous/help-center'
import miscellaneous_documentation from './miscellaneous/documentation'
import miscellaneous_api_documentation from './miscellaneous/api-documentation'
import miscellaneous_release_notes from './miscellaneous/release-notes'
import miscellaneous_feedback from './miscellaneous/feedback'
import miscellaneous_error from './miscellaneous/error'
import miscellaneous_maintenance from './miscellaneous/maintenance'
import miscellaneous_coming_soon from './miscellaneous/coming-soon'
import mobile_mobile_candidate_dashboard from './mobile/mobile-candidate-dashboard'
import mobile_mobile_job_search from './mobile/mobile-job-search'
import mobile_mobile_job_details from './mobile/mobile-job-details'
import mobile_mobile_apply_job from './mobile/mobile-apply-job'
import mobile_mobile_ai_interview from './mobile/mobile-ai-interview'
import mobile_mobile_coding_test from './mobile/mobile-coding-test'
import mobile_mobile_notifications from './mobile/mobile-notifications'
import mobile_mobile_chat from './mobile/mobile-chat'
import mobile_mobile_profile from './mobile/mobile-profile'
import mobile_mobile_settings from './mobile/mobile-settings'

export const pageCatalog = [
  website_home,
  website_features,
  website_pricing,
  website_about_us,
  website_contact_us,
  website_blog,
  website_blog_details,
  website_faqs,
  website_privacy_policy,
  website_terms_and_conditions,
  auth_login,
  auth_register,
  auth_choose_role,
  auth_forgot_password,
  auth_reset_password,
  auth_verify_email,
  auth_two_factor_authentication,
  auth_account_setup,
  hr_dashboard,
  hr_company_profile,
  hr_team_management,
  hr_hr_profile,
  hr_create_job,
  hr_edit_job,
  hr_job_listings,
  hr_job_details,
  hr_candidate_applications,
  hr_candidate_profile,
  hr_resume_viewer,
  hr_ai_resume_analysis,
  hr_candidate_ranking,
  hr_interview_scheduler,
  hr_interview_results,
  hr_coding_test_dashboard,
  hr_recruitment_analytics,
  hr_calendar,
  hr_messages,
  hr_notifications,
  ai_resume_parser,
  ai_ats_score_report,
  ai_ai_candidate_matching,
  ai_ai_skill_gap_analysis,
  ai_ai_interview_chatbot,
  ai_live_video_interview,
  ai_speech_analysis,
  ai_interview_transcript,
  ai_coding_assessment,
  ai_ai_coding_evaluation,
  ai_recruitment_insights,
  ai_ai_report_generator,
  candidate_candidate_dashboard,
  candidate_profile,
  candidate_edit_profile,
  candidate_upload_resume,
  candidate_resume_history,
  candidate_job_search,
  candidate_job_details,
  candidate_saved_jobs,
  candidate_applied_jobs,
  candidate_application_status,
  candidate_interview_schedule,
  candidate_coding_test,
  candidate_interview_feedback,
  candidate_notifications,
  candidate_settings,
  communication_inbox,
  communication_chat_with_recruiter,
  communication_ai_career_assistant,
  communication_email_templates,
  communication_interview_invitations,
  communication_offer_letter,
  reports_hiring_funnel,
  reports_candidate_analytics,
  reports_department_analytics,
  reports_ai_hiring_reports,
  reports_export_reports,
  reports_audit_logs,
  admin_admin_dashboard,
  admin_companies,
  admin_recruiters,
  admin_candidates,
  admin_subscription_plans,
  admin_payments,
  admin_revenue_dashboard,
  admin_ai_usage,
  admin_api_management,
  admin_user_roles_and_permissions,
  admin_security_settings,
  admin_system_logs,
  admin_support_tickets,
  admin_cms_management,
  admin_platform_settings,
  billing_plans,
  billing_billing,
  billing_payment_history,
  billing_invoices,
  billing_usage_statistics,
  miscellaneous_help_center,
  miscellaneous_documentation,
  miscellaneous_api_documentation,
  miscellaneous_release_notes,
  miscellaneous_feedback,
  miscellaneous_error,
  miscellaneous_maintenance,
  miscellaneous_coming_soon,
  mobile_mobile_candidate_dashboard,
  mobile_mobile_job_search,
  mobile_mobile_job_details,
  mobile_mobile_apply_job,
  mobile_mobile_ai_interview,
  mobile_mobile_coding_test,
  mobile_mobile_notifications,
  mobile_mobile_chat,
  mobile_mobile_profile,
  mobile_mobile_settings,
]

export const pageCategories = Array.from(
  new Set<PageCategory>(pageCatalog.map((page) => page.category)),
)

export type { PageCategory, PageDefinition, PageKind } from './pageTypes'