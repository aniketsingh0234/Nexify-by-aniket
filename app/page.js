"use client"
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

function Page() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (status === 'loading') return; // Wait for session to load
    
    if (isRedirecting) return; // Prevent multiple redirects
    
    setIsRedirecting(true);
    
    if (session) {
      router.replace("/Dashboard");
    } else {
      router.replace("/Auth/SignIn");
    }
  }, [router, session, status, isRedirecting]);
  
  // Show nothing or minimal loading state while redirecting
  if (status === 'loading' || isRedirecting) {
    return null; // Return null to show nothing while redirecting
  }
  
  return null;
}

export default Page;
