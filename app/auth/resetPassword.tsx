import React from "react";
import resetPassword from "~/components/images/Frame 39.png";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, Lock } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

// Validation schema using Yup
const ResetPasswordSchema = Yup.object().shape({
  newPassword: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("New Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required("Confirm Password is required"),
});

interface ResetPasswordValues {
  newPassword: string;
  confirmPassword: string;
}

export default function ResetPassword() {
  const navigate = useNavigate();

  const initialValues: ResetPasswordValues = {
    newPassword: "",
    confirmPassword: "",
  };

  const handleSubmit = (values: ResetPasswordValues) => {
    console.log("Submitted values:", values);
    navigate("/CongratsMessage");
  };

  return (
    <div className="relative h-screen bg-[#EFEFEF]">
      <Link to="/login">
        <div className="title text-xl px-4 text-gray-900 py-2 rounded-lg mt-5 bg-white font-semibold italic inline-flex gap-2 items-center justify-center md:justify-start mx-auto md:ml-20 text-gray-900 w-max">
          <ChevronLeft className="w-6 h-6 text-gray-900" />
          <h1 className="text-gray-900">Back</h1>
        </div>
      </Link>

      <div className="flex flex-1 items-center justify-center px-4 md:px-0 min-h-screen">
        <div className="bg-white w-full max-w-md md:w-[350px] py-8 px-5 rounded-lg shadow-lg text-center relative z-10">
          <h2 className="text-2xl md:text-3xl font-medium mb-6 text-gray-900">
            Reset Password
          </h2>

          <Formik
            initialValues={initialValues}
            validationSchema={ResetPasswordSchema}
            onSubmit={handleSubmit}
          >
            {() => (
              <Form className="flex flex-col gap-4">
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Field
                    type="password"
                    name="newPassword"
                    placeholder="New Password"
                    className="w-full border p-2 pl-10 rounded focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-900 bg-white"
                  />
                </div>
                <ErrorMessage
                  name="newPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Field
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    className="w-full border p-2 pl-10 rounded focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-900 bg-white"
                  />
                </div>
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />

                <button
                  type="submit"
                  className="w-full mt-4 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base"
                >
                  Confirm
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-[#FF057C] to-[#FFAE3A] [clip-path:polygon(86%_0,100%_0,100%_100%,40%_100%)]"></div>

      <div className="absolute top-1/2 right-5 transform -translate-y-1/2 flex justify-center md:justify-end">
        <img
          src={resetPassword}
          alt="resetPassword"
          className="w-48 md:w-[300px]"
        />
      </div>
    </div>
  );
}
