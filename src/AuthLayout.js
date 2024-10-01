import React from 'react';
import './AuthLayout.css'

function AuthLayout({ children }) {
  return (
    <div>
      <main>{children}</main>
    </div>
  );
}

export default AuthLayout;
