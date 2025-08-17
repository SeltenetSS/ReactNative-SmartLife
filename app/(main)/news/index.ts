import React from 'react';
import { useRouter } from 'expo-router';

export default function NewsIndex() {
  const router = useRouter();

  React.useEffect(() => {
    // Default olaraq All ekranına yönləndir
    router.replace('/(main)/news/screens/NewList');
  }, []);

  return null;
}
