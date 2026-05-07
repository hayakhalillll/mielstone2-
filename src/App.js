import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./Login";
import RegisterUser from "./RegisterUser";
import RegisterEmployer from "./RegisterEmployer";
import ForgotPassword from "./ForgotPassword";
import Dashboard from "./Dashboard";
import Account from "./Account";
import InstructorAccount from "./InstructorAccount";
import InstructorView from "./InstructorView";
import EmployerProfile from "./EmployerProfile";
import AdminEmployers from "./AdminEmployers";
import AdminEmployerView from "./AdminEmployerView";
import StudentProjects from "./StudentProjects";
import SearchUsers from "./SearchUsers";
import Notifications from "./Notifications";
import Invitations from "./Invitations";
import ProjectCollaborators from "./ProjectCollaborators";
import InstructorProjects from "./InstructorProjects";
import ProjectsExplorer from "./ProjectsExplorer";
import PortfolioExplorer from "./PortfolioExplorer";
import PortfolioView from "./PortfolioView";
import ProjectView from "./ProjectView";
import AdminPanel from "./AdminPanel";
import StudentAppeals from "./StudentAppeals";
import Favorites from "./Favorites";
import RecommendedProjects from "./RecommendedProjects";
import Messages from "./Messages";
import StudentStats from "./StudentStats";
import EmployerStats from "./EmployerStats"; 
import PlatformStats from "./PlatformStats"; 
import EmployerInternships from "./EmployerInternships";
import StudentInternships from "./StudentInternships";
import EmployerApplications from "./EmployerApplications";
import InstructorCourses from "./InstructorCourses";








function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register-user" element={<RegisterUser />} />
        <Route path="/register-employer" element={<RegisterEmployer />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/account" element={<Account />} />
        <Route path="/instructor-account" element={<InstructorAccount />} />
        <Route path="/instructor-view" element={<InstructorView />} />
        <Route path="/employer-profile" element={<EmployerProfile />} />
        <Route path="/admin-employers" element={<AdminEmployers />} />
        <Route path="/admin-employer-view" element={<AdminEmployerView />} />
        <Route path="/projects" element={<StudentProjects />} />
        <Route path="/search" element={<SearchUsers />} /> 
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/invitations" element={<Invitations />} />
        <Route path="/project-collaborators" element={<ProjectCollaborators />} />
        <Route path="/instructor-projects" element={<InstructorProjects />} />
        <Route path="/projects-explorer" element={<ProjectsExplorer />} />  
        <Route path="/portfolio-explorer" element={<PortfolioExplorer />} />
        <Route path="/portfolio-view" element={<PortfolioView />} />
        <Route path="/project-view" element={<ProjectView />} />
        <Route path="/admin-panel" element={<AdminPanel />} /> 
        <Route path="/student-appeals" element={<StudentAppeals />} /> 
        <Route path="/favorites" element={<Favorites />} /> 
        <Route path="/recommended" element={<RecommendedProjects />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/student-stats" element={<StudentStats />} />
        <Route path="/employer-stats" element={<EmployerStats />} />
        <Route path="/platform-stats" element={<PlatformStats />} />
        <Route path="/employer-internships" element={<EmployerInternships />} />
        <Route path="/student-internships" element={<StudentInternships />} />
        <Route path="/employer-applications" element={<EmployerApplications />} />
        <Route path="/instructor-courses" element={<InstructorCourses />} />  
        


      </Routes>
    </Router>
  );
}

export default App;