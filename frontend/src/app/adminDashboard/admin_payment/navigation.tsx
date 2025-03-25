import React, { useState } from 'react';

const NavigationBar: React.FC = () => {
  // State to keep track of which button is clicked
  const [clickedButton, setClickedButton] = useState<string | null>(null);

  // Function to handle button clicks
  const handleButtonClick = (buttonName: string) => {
    setClickedButton(buttonName === clickedButton ? null : buttonName);
  };

  // Array of button names
  const buttons: string[] = [
    'DASHBOARD', 'USER MANAGEMENT', 'INTERNSHIP & JOB', 'SERVICES',
    'TRAINING & SKILLS', 'RESOURCES', 'PAYMENTS', 'ANALYTICS',
    'SUPPORT', 'SETTINGS'
  ];

  // Define the button text style
  const buttonTextStyle = {
    fontFamily: 'Montserrat, sans-serif',
    fontWeight: 700,
    fontSize: '18px', // Adjusted font size
    lineHeight: '162%',
    letterSpacing: '0%',
    textAlign: 'center' as const,
    textTransform: 'uppercase' as const,
  } as const;

  return (
    <div style={{ 
      backgroundColor: 'rgba(56, 57, 58, 1)', 
      padding: '10px 20px', 
      width: '95%', // Set width to 95%
      maxWidth: '1400px', // Optional: Set a max width for larger screens
      margin: '0 auto' // Center the section
    }} className="text-white lg:px-16">
      {/* Responsive grid layout for buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {buttons.map((buttonName) => (
          <div key={buttonName} className="flex justify-center">
            <button
              style={{
                ...buttonTextStyle,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '40px', // Consistent height
                padding: '0 15px', // Adjusted padding
                borderRadius: '5px', // Rounded corners
                width: '100%', // Full width of the grid cell
              }}
              className={`${
                buttonName === clickedButton
                  ? 'bg-purple-600'
                  : buttonName === 'PAYMENTS' && clickedButton === null
                    ? 'bg-purple-500'
                    : 'bg-transparent'
              }`}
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