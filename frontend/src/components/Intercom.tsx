"use client";

import { useEffect } from 'react';
import Script from 'next/script';

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: number;
  user_hash?: string;
}

const IntercomComponent = () => {
  useEffect(() => {
    // Function to update user information
    const updateUserInfo = (user: User) => {
      if (typeof window !== 'undefined' && (window as any).Intercom) {
        (window as any).Intercom('update', {
          user_id: user.id,
          name: user.name,
          email: user.email,
          created_at: user.createdAt,
          user_hash: user.user_hash
        });
      }
    };

    // Cleanup on unmount
    return () => {
      if (typeof window !== 'undefined' && (window as any).Intercom) {
        (window as any).Intercom('shutdown');
      }
    };
  }, []);

  return (
    <>
      <Script id="intercom-settings" strategy="beforeInteractive">
        {`
          window.intercomSettings = {
            api_base: "https://api-iam.intercom.io",
            app_id: "sdj79iwv"
          };
        `}
      </Script>

      <Script id="intercom-widget" strategy="afterInteractive">
        {`
          (function(){var w=window;var ic=w.Intercom;if(typeof ic==="function"){ic('reattach_activator');ic('update',w.intercomSettings);}else{var d=document;var i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};w.Intercom=i;var l=function(){var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/sdj79iwv';var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);};if(document.readyState==='complete'){l();}else if(w.attachEvent){w.attachEvent('onload',l);}else{w.addEventListener('load',l,false);}}})();
        `}
      </Script>
    </>
  );
};

export default IntercomComponent; 