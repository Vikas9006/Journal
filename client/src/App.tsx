import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";

import LoginPage from "@/features/auth/pages/LoginPage";
import { isAuthenticated } from "@/features/utils/auth.utils";
import Home from "@/Home";
import SignupPage from "@/features/auth/pages/SignupPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated() ? <Navigate to='/home' /> : <Navigate to='/login' />}
        />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  )
};

export default App;
