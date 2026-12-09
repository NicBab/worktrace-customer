import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider, useAuth, loginUrl } from "@/lib/AuthContext";
import { ThemeProvider } from "@/lib/theme/ThemeContext";
import { OrgProvider } from "@/lib/org/OrgContext";
import ScrollToTop from "@/components/ScrollToTop";
import PortalLayout from '@/screens/portal/PortalLayout';
import PortalDashboard from '@/screens/portal/PortalDashboard';
import PortalWorkOrders from '@/screens/portal/PortalWorkOrders';
import PortalWorkOrderDetail from '@/screens/portal/PortalWorkOrderDetail';
import PortalProjects from '@/screens/portal/PortalProjects';
import PortalProjectDetail from '@/screens/portal/PortalProjectDetail';
import PortalEstimates from '@/screens/portal/PortalEstimates';
import PortalEstimateDetail from '@/screens/portal/PortalEstimateDetail';
import PortalInvoices from '@/screens/portal/PortalInvoices';
import PortalInvoiceDetail from '@/screens/portal/PortalInvoiceDetail';
import PortalDocuments from '@/screens/portal/PortalDocuments';
import PortalDocumentDetail from '@/screens/portal/PortalDocumentDetail';
import PortalApprovals from '@/screens/portal/PortalApprovals';
import PortalMessages from '@/screens/portal/PortalMessages';
import PortalProfile from '@/screens/portal/PortalProfile';
import AcceptInvitation from '@/screens/portal/AcceptInvitation';
function Gate(){
 const {isLoadingAuth,isAuthenticated,connectionError,customerMemberships}=useAuth();
 const invitation=window.location.pathname==='/accept-invitation';
 React.useEffect(()=>{if(!invitation&&!isLoadingAuth&&!isAuthenticated&&!connectionError)window.location.replace(loginUrl);},[invitation,isLoadingAuth,isAuthenticated,connectionError]);
 if(invitation)return <AcceptInvitation/>;
 if(isLoadingAuth)return <main className="p-6">Checking session…</main>;
 if(connectionError)return <main className="p-6">{connectionError} <a href={loginUrl}>Sign in</a></main>;
 if(!isAuthenticated||!customerMemberships.length)return <main className="p-6">Checking portal access…</main>;
 return <Workspace/>;
}
function Workspace(){return <Router><OrgProvider><ScrollToTop/><div className="bg-primary/10 text-primary text-xs text-center p-1">Local customer preview — sample data only</div><Routes><Route path="/" element={<Navigate to="/portal" replace/>}/><Route element={<PortalLayout/>}>
            <Route path="/portal" element={<PortalDashboard />} />
            <Route path="/portal/work-orders" element={<PortalWorkOrders />} />
            <Route path="/portal/work-orders/:id" element={<PortalWorkOrderDetail />} />
            <Route path="/portal/projects" element={<PortalProjects />} />
            <Route path="/portal/projects/:id" element={<PortalProjectDetail />} />
            <Route path="/portal/estimates" element={<PortalEstimates />} />
            <Route path="/portal/estimates/:id" element={<PortalEstimateDetail />} />
            <Route path="/portal/invoices" element={<PortalInvoices />} />
            <Route path="/portal/invoices/:id" element={<PortalInvoiceDetail />} />
            <Route path="/portal/documents" element={<PortalDocuments />} />
            <Route path="/portal/documents/:id" element={<PortalDocumentDetail />} />
            <Route path="/portal/approvals" element={<PortalApprovals />} />
            <Route path="/portal/messages" element={<PortalMessages />} />
            <Route path="/portal/profile" element={<PortalProfile />} />
</Route><Route path="*" element={<Navigate to="/portal" replace/>}/></Routes></OrgProvider></Router>}

export default function App(){return <ThemeProvider><AuthProvider><QueryClientProvider client={queryClientInstance}><Gate/><Toaster/></QueryClientProvider></AuthProvider></ThemeProvider>}
