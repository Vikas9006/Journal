import { useNavigate } from 'react-router-dom';

// TODO This is temp file and shall be deleted
const Home = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };
  return (
    <>
      <div>Hi user</div>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
};

export default Home;
