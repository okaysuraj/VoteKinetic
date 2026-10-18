// Public entry points and account/status pages.
import { lazy } from 'react';
import { Route } from 'react-router-dom';

import { Welcome } from '../pages/Welcome';
import { Login } from '../pages/Login';
const Register = lazy(() => import('../pages/Register').then(module => ({ default: module.Register })));
const SplashScreen = lazy(() => import('../pages/common/SplashScreen').then(module => ({ default: module.SplashScreen })));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword').then(module => ({ default: module.ForgotPassword })));
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword').then(module => ({ default: module.ResetPassword })));
const EmailVerification = lazy(() => import('../pages/auth/EmailVerification').then(module => ({ default: module.EmailVerification })));
const VerificationStatus = lazy(() => import('../pages/VerificationStatus').then(module => ({ default: module.VerificationStatus })));
const LogoutConfirmation = lazy(() => import('../pages/common/LogoutConfirmation').then(module => ({ default: module.LogoutConfirmation })));
const AppUpdateRequired = lazy(() => import('../pages/common/AppUpdateRequired').then(module => ({ default: module.AppUpdateRequired })));
const AccessDenied = lazy(() => import('../pages/errors/AccessDenied').then(module => ({ default: module.AccessDenied })));
const SystemMaintenance = lazy(() => import('../pages/errors/SystemMaintenance').then(module => ({ default: module.SystemMaintenance })));
const AccountDisabled = lazy(() => import('../pages/errors/AccountDisabled').then(module => ({ default: module.AccountDisabled })));
const AlreadyVoted = lazy(() => import('../pages/errors/AlreadyVoted').then(module => ({ default: module.AlreadyVoted })));

export const publicRoutes = (
  <>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/signup" element={<Register />} />
      <Route path="/splash" element={<SplashScreen />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<EmailVerification />} />
      <Route path="/verification" element={<VerificationStatus />} />
      <Route path="/logout-confirm" element={<LogoutConfirmation />} />
      <Route path="/update-required" element={<AppUpdateRequired />} />
      <Route path="/403" element={<AccessDenied />} />
      <Route path="/access-denied" element={<AccessDenied />} />
      <Route path="/maintenance" element={<SystemMaintenance />} />
      <Route path="/disabled" element={<AccountDisabled />} />
      <Route path="/account-disabled" element={<AccountDisabled />} />
      <Route path="/already-voted" element={<AlreadyVoted />} />
  </>
);
