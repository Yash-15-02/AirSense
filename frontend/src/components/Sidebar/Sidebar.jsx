import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Sidebar = ({ isOpen }) => {
  const { isAuthenticated } = useContext(AuthContext);

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Analytics', path: '/analytics', icon: '📈' },
    { label: 'City Details', path: '/city-details', icon: '🏙️' },
    { label: 'Compare Cities', path: '/compare', icon: '🔄' },
  ];

  return (
    <div
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-gray-800 text-white transition-all duration-300 min-h-screen fixed left-0 top-16`}
    >
      <div className="p-4">
        {isAuthenticated && (
          <div className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center space-x-4 p-3 rounded hover:bg-gray-700 transition"
              >
                <span className="text-xl">{item.icon}</span>
                {isOpen && <span>{item.label}</span>}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
