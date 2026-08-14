import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import CreateInstructor from "./pages/CreateInstructor";
import CreateStudent from "./pages/CreateStudent";
import CreateCourse from "./pages/CreateCourse";
import ViewCourses from "./pages/ViewCourse";
import ViewTrainers from "./pages/ViewTrainers";
import ViewStudents from "./pages/ViewStudents";
import UploadMaterial from "./pages/UploadMaterial";
import ViewMaterials from "./pages/ViewMaterials";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin/create-instructor" element={<CreateInstructor />} />
        <Route path="/admin/view-trainers" element={<ViewTrainers />} />
        <Route path="/admin/create-course" element={<CreateCourse />} />
        <Route path="/admin/view-course" element={<ViewCourses />} />
        <Route path="/instructor/view-course" element={<ViewCourses />} />
        <Route path="/instructor/create-student" element={<CreateStudent />} />
        <Route path="/instructor/view-students" element={<ViewStudents />} />
        <Route path="/trainer/students" element={<ViewStudents />} />
        <Route path="/instructor/upload-material" element={<UploadMaterial />} />
        <Route path="/instructor/view-materials" element={<ViewMaterials />} />
        <Route path="/trainer/view-materilas" element={<ViewMaterials />} />
      </Routes>
    </BrowserRouter> 
  );
}

export default App;