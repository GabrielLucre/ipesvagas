import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CompleteLogin() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/');
  }, [navigate]);

  return null;
}
