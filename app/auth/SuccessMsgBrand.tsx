import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { FaCheck } from 'react-icons/fa';

export default function SuccessMsgBrand() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      
      setVisible(false);
      
      setTimeout(() => {
        navigate("/");
      }, 1500); 
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1.5 }}
      className="flex items-center justify-center h-screen bg-[#FAFAF9]"
    >
      <div className="flex flex-col items-center justify-center gap-6 px-4">
        <FaCheck className="text-7xl mb-4 text-transparent bg-clip-text bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A]" />
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Congratulations!
        </h2>
        <p className="text-gray-600 text-center max-w-md">
          You have completed your account successfully.
        </p>
      </div>
    </motion.div>
  );
}
