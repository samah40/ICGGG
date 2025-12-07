import { steps } from 'framer-motion'
import React from 'react'

export default function ProgressBar({ currentStep }: { currentStep: number }) {
   const steps=[1,2,3,4]
  return (
     <div className="flex gap-4 my-6">
      {steps.map(step => (
        <div key={step} className={`w-24 h-1 rounded-full ${currentStep >= step ? "bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A]" : "bg-gray-300"}`}></div>
      ))}
    </div>
  )
}
