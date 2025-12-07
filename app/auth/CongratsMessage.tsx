import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { FaCheck } from 'react-icons/fa';

export default function CongratsMessage() {
  
  const navigate=useNavigate()
  useEffect(() => {
      const timer = setTimeout(() => {
          navigate("/");
        }, 3000); 
    
  
      return () => clearTimeout(timer);
    }, []);
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-100 px-4">
  
      <FaCheck className="text-7xl mb-4 text-transparent bg-clip-text bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A]" />
      
    
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
        Congratulations!
      </h2>
   
      <p className="text-gray-700 text-center max-w-md">
        Your password has been reset successfully.
      </p>

    
   
    </div>
  );
}
