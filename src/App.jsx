import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import CompleteLogin from './pages/CompleteLogin.jsx';
import ToastProvider from './components/common/ToastProvider';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ToastProvider />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/complete-login" element={<CompleteLogin />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
export default App;