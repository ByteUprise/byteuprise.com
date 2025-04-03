"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // If you're using the App Router

const NavigationBar: React.FC = () => {
  const [clickedButton, setClickedButton] = useState<string | null>(null);
  const router = useRouter();

  const buttons: string[] = [
    'DASHBOARD', 'USER MANAGEMENT', 'INTERNSHIP & JOB', 'SERVICES',
    'TRAINING & SKILLS', 'RESOURCES', 'PAYMENTS', 'ANALYTICS',
    'SUPPORT', 'SETTINGS'
  ];

  const routeMap: Record<string, string> = {
    'DASHBOARD': '/adminDashboard',
    'USER MANAGEMENT': '/adminDashboard/User-management',
    'INTERNSHIP & JOB': '/adminDashboard/Job-management',
    'SERVICES': '/adminDashboard/services',
    'TRAINING & SKILLS': '/adminDashboard/TraningAndSkill',
    'RESOURCES': '/adminDashboard/admin_resources',
    'PAYMENTS': '/adminDashboard/admin_payment',
    'ANALYTICS': '/adminDashboard/Analytics-AdminDashboard',
    'SUPPORT': '/adminDashboard/Support-AdminDashbord',
    'SETTINGS': '/settings',
  };

  const handleButtonClick = (buttonName: string) => {
    setClickedButton(buttonName);
    const route = routeMap[buttonName];
    if (route) {
      router.push(route);
    }
  };

  const buttonTextStyle = {
    fontFamily: 'Montserrat, sans-serif',
    fontWeight: 700,
    fontSize: '18px',
    lineHeight: '162%',
    letterSpacing: '0%',
    textAlign: 'center' as const,
    textTransform: 'uppercase' as const,
  } as const;

  return (
    <div
      style={{
        backgroundColor: 'rgba(56, 57, 58, 1)',
        padding: '10px 20px',
        width: '95%',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
      className="text-white lg:px-16"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {buttons.map((buttonName) => (
          <div key={buttonName} className="flex justify-center">
            <button
              style={{
                ...buttonTextStyle,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '40px',
                padding: '0 15px',
                borderRadius: '5px',
                width: '100%',
                backgroundColor:
                  buttonName === clickedButton
                    ? 'rgba(140, 82, 255, 1)'
                    : 'transparent',
              }}
              onClick={() => handleButtonClick(buttonName)}
            >
              {buttonName}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NavigationBar;
