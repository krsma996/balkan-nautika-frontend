import { BrowserRouter, Route, Routes } from "react-router-dom";

import { HomePage } from "../features/homepage/HomePage";
import { ProtectedRoute } from "./ProtectedRoute";
import { UserProfile } from "../features/user-profile/UserProfile";
// import { UserLogin } from "../features/login/components/UserLogin";
// import { UserRegister } from "../features/login/components/UserRegister";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/login" element={<UserLogin />} />
        <Route path="/register" element={<UserRegister />} /> */}
         <Route element={<ProtectedRoute />}/>
         <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
};