import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { App as NativeApp } from '@capacitor/app';

// Android's Back button: from any other page go to the calculator, and from the
// calculator leave the app. Does nothing on the website.
const AndroidBackButton = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;

    const listener = NativeApp.addListener('backButton', () => {
      if (pathname === '/') {
        NativeApp.minimizeApp();
      } else {
        navigate('/', { replace: true });
      }
    });
    return () => {
      listener.then((handle) => handle.remove());
    };
  }, [navigate, pathname]);

  return null;
};

export default AndroidBackButton;
