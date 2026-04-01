// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { DashboardLayout } from './components/layout/DashboardLayout';
// import { SectionOne } from './pages/SectionOne';

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Redirect root to dashboard */}
//         <Route path="/" element={<Navigate to="/dashboard/section1" replace />} />
        
//         <Route path="/dashboard" element={<DashboardLayout />}>
//           <Route index element={<div className="p-4 text-gray-500">Dashboard Home (WIP)</div>} />
//           <Route path="section1" element={<SectionOne />} />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



import SectionOneHR from './components/SectionOneHr';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 ">
         <main>
        {/* Rendering our HR Section I Dashboard */}
        <SectionOneHR />
      </main>
    </div>
  );
}

export default App;