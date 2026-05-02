import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import { getToken } from './utils/auth';
import Signup from './pages/SignUp';

function App() {
  const [page, setPage] = useState(getToken() ? 'dashboard' : 'login');

  return (
    <>
      {page === 'dashboard' && <Navbar setPage={setPage} />}

      {page === 'login' && <Login setPage={setPage} />}

      {page === 'signup' && <Signup setPage={setPage} />}

      {page === 'dashboard' && <Dashboard />}
    </>
  );
}

export default App;