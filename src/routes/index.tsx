import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import DashboardLayout from "../components/layouts/Dashboard";
import NotFound from "../components/notFound/NotFound";
import JobManagement from "../components/rightsidecomponent/jobmanagement/JobManagement";
import Overview from "../components/rightsidecomponent/overview/Overview";
import SignInPage from "../components/signIn/SignIn";
// import UserManagement from "../components/rightsidecomponent/usermanagement/UserManagement";
// import Subscription from "../components/rightsidecomponent/subscription/Subscription";
// import PaymentHistory from "../components/rightsidecomponent/candidates/CandidatesList";
import Setting from "../components/rightsidecomponent/setting/Setting";
// import CompanyDetails from "../components/rightsidecomponent/usermanagement/CompanyDetails";

import CandidatesList from "../components/rightsidecomponent/candidates/CandidatesList";
import CandidateInfo from "../components/rightsidecomponent/candidates/interviewcall/InterviewCall";
import ProfilePage from "../components/rightsidecomponent/candidates/profile/page";
import ChatConversation from "../components/rightsidecomponent/chat/Chat";
import JobPostingForm from "../components/rightsidecomponent/jobmanagement/JobPostingForm";
import JobUpdateForm from "../components/rightsidecomponent/jobmanagement/JobUpdateForm";
import Summary from "../components/rightsidecomponent/jobmanagement/PostCheckout";
import BillingInfo from "../components/rightsidecomponent/jobmanagement/billinginfo/BillingInfo";
import InterviewCandidatesList from "../components/rightsidecomponent/videointerview/InterviewCandidatesList";
import Unauthorized from "../components/unauthorized/Unauthorized";
import PrivateRoute from "../components/privateroute/PrivateRoute";
import PositionCandidatesList from "../components/rightsidecomponent/candidates/PositionCandidateList/PositionCandidateList";
import NewChat from "../components/rightsidecomponent/chat/NewChat";

const RouterProvider: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignInPage />} />

        <Route path="/dashboard" element={
          
          <PrivateRoute allowedRoles={[ "EMPLOYEE", ]} >
            <DashboardLayout />
          </PrivateRoute>
          }>
          {/* <Route index={true} element={<Overview />} /> */}
          <Route path="overview" element={<Overview title="Overview" />} />
          <Route path="job-posting" element={<JobManagement option="div" />} />
          <Route path="job-posting/new-job" element={<JobPostingForm />} />
          <Route
            path="job-posting/new-job/post-checkout"
            element={<Summary />}
          />
          <Route
            path="job-posting/new-job/billing-info"
            element={<BillingInfo />}
          />
          <Route path="candidates-list" element={<CandidatesList />} />
          <Route path="interview-list" element={<InterviewCandidatesList />} />
          <Route path="candidates-list/:id" element={<ProfilePage />} />
          <Route
            path="candidates-list/interview-call/:id"
            element={<CandidateInfo />}
          />
          <Route path="chats" element={<NewChat />} />
          <Route path="chat" element={<ChatConversation />} />
          <Route path="job-posting/:id" element={<JobUpdateForm />} />
          <Route path="candidates/:id" element={<PositionCandidatesList />} />

          {/* <Route path="subscription" element={<Subscription />} />
                    <Route path="payment-history" element={<PaymentHistory />} />
                    <Route path="user-management/company-details" element={<CompanyDetails />} />
                    <Route path="job-management/job-details" element={<JobDetails />} /> */}
          <Route path="profile" element={<Setting />} />
          <Route path="*" element={<NotFound />} />
         
        </Route>
              <Route path="/unauthorized" element={<Unauthorized/>} />
      </Routes>
    </Router>
  );
};

export default RouterProvider;
