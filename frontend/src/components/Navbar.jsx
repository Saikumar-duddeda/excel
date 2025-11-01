import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { Button } from './ui/button';
import { BarChart3, LogOut, User, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2" data-testid="navbar-logo">
            <BarChart3 className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">ExcelAnalytics</span>
          </Link>

          {isAuthenticated && (
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" data-testid="nav-dashboard-link">
                <Button variant="ghost" size="sm">Dashboard</Button>
              </Link>
              {user?.role === 'admin' && (
                <Link to="/admin" data-testid="nav-admin-link">
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    <Shield className="h-4 w-4 mr-1" />
                    Admin
                  </Button>
                </Link>
              )}
              <div className="flex items-center space-x-2 px-3 py-1 bg-gray-100 rounded-full">
                <User className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700" data-testid="nav-user-name">{user?.name}</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                data-testid="nav-logout-button"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
