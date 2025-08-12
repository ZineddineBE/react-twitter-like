
import { Link, useNavigate } from "react-router";
import useAuth from "./context/useAuth";

function Logo() {
  return (
    <h2>
      <Link to="/">Twitter</Link>
    </h2>
  );
}

function ButtonLogin() {
  return <Link to="/auth/login">Login</Link>;
}

function ButtonRegister() {
  return <Link to="/auth/register">Register</Link>;
}

export default function Header() {
    const navigate = useNavigate();

    const { token, setToken, setUser } = useAuth();
    
    
    
    const logout = () => {
      setToken(null);
      setUser(null);
      navigate("/");
    };
    
    return (
      <header>
          <Logo />
          {token ? (
                <>
                    <Link to ="/new-tweet">New tweet</Link>
                    <button onClick={logout}>Logout</button>
                </>
                
                ) : (
                  <>
                      <ButtonRegister />
                      <ButtonLogin />
                  </>
          )}
      </header>
    );
}
