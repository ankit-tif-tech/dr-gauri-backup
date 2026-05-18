"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Image from "next/image";
import { bookAppointment } from "@/utils/api/common";

const Hero = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    message: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors: any = {};

    // First Name
    if (!formData.first_name.trim()) {
      newErrors.first_name = "First name is required";
    } else if (formData.first_name.trim().length < 2) {
      newErrors.first_name = "Minimum 2 characters required";
    }

    // Last Name
    if (!formData.last_name.trim()) {
      newErrors.last_name = "Last name is required";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    // Phone
    if (!formData.phone_number.trim()) {
      newErrors.phone_number = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone_number)) {
      newErrors.phone_number = "Enter valid 10 digit number";
    }

    // Message
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 0) {
      newErrors.message = "Message should be at least 0 characters";
    }

    setErrors(newErrors);

    // Stop submit if errors exist
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const response = await bookAppointment(formData);

      if (response?.data?.status) {
        setIsSuccess(true);

        setFormData({
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          message: "",
        });

        setErrors({});
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="relative w-full  overflow-hidden bg-white">
      {/* Background Images */}
      <motion.div
        className="absolute top-0 left-0 w-full z-0"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* Desktop Background */}
        {/* fixed */}
        <Image
          src="/Images/Webpage.png"
          alt="Background"
          className="hidden lg:block w-full object-cover"
          width={1600}
          height={900}
        />
        {/* Mobile Background */}
        <Image
          src="/Images/mobilebackground.png"
          alt="Background Mobile"
          className="block lg:hidden w-full object-cover"
          width={800}
          height={600}
        />
      </motion.div>

      <Navbar />

      {/* Main Content Container (Frame + Glow) */}
      <div className="relative z-10 flex justify-center items-start pt-[120px] lg:pt-[159px] px-4 lg:px-[41px] py-10">
        <div className="relative w-full max-w-[1600px]">
          {/* Shadow/Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-[20px] lg:rounded-[40px] pointer-events-none"
            style={{
              boxShadow:
                "0 0 60px 30px rgba(253, 253, 253, 0), 0 0 100px 50px rgba(0, 0, 0, 0.4)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          />

          {/* Frame Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 2.2 }}
          >
            {/* Desktop Frame */}
            <Image
              src="/Images/uni.png"
              alt="Frame"
              className="hidden lg:block w-full h-auto rounded-[40px] object-contain cursor-pointer"
              width={1600}
              height={900}
              onClick={() => {
                setIsModalOpen(true);
                setIsSuccess(false);
              }}
            />
            {/* Mobile Frame */}
            <Image
              src="/Images/mobileuninew.png"
              alt="Frame Mobile"
              className="block lg:hidden w-full h-auto rounded-[20px] object-contain"
              width={800}
              height={600}
              onClick={() => {
                setIsModalOpen(true);
                setIsSuccess(false);
              }}
            />
            {isModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                {/* MODAL BOX */}
                <div className="bg-white rounded-2xl w-[90%] max-w-[600px] p-6 relative shadow-2xl">
                  {/* CLOSE BUTTON */}
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-4 right-4 text-xl text-gray-600"
                  >
                    ✕
                  </button>

                  {/* CONDITIONAL UI */}
                  {!isSuccess ? (
                    <>
                      <h2 className="text-2xl font-bold text-[#0B2C5F] mb-2">
                        Book an Appointment
                      </h2>
                      <p className="text-gray-500 mb-4">
                        Please fill out the form below to contact us.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-3">
                        {/* First Name */}
                        <div>
                          <input
                            type="text"
                            name="first_name"
                            placeholder="First name"
                            value={formData.first_name}
                            onChange={handleChange}
                            className={`w-full border rounded-lg p-3 ${
                              errors.first_name ? "border-red-500" : ""
                            }`}
                          />

                          {errors.first_name && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.first_name}
                            </p>
                          )}
                        </div>

                        {/* Last Name */}
                        <div>
                          <input
                            type="text"
                            name="last_name"
                            placeholder="Last name"
                            value={formData.last_name}
                            onChange={handleChange}
                            className={`w-full border rounded-lg p-3 ${
                              errors.last_name ? "border-red-500" : ""
                            }`}
                          />

                          {errors.last_name && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.last_name}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div>
                          <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full border rounded-lg p-3 ${
                              errors.email ? "border-red-500" : ""
                            }`}
                          />

                          {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <input
                            type="tel"
                            name="phone_number"
                            placeholder="Mobile number"
                            value={formData.phone_number}
                            onChange={handleChange}
                            className={`w-full border rounded-lg p-3 ${
                              errors.phone_number ? "border-red-500" : ""
                            }`}
                          />

                          {errors.phone_number && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.phone_number}
                            </p>
                          )}
                        </div>

                        {/* Message */}
                        <div>
                          <textarea
                            name="message"
                            placeholder="How can we help?"
                            value={formData.message}
                            onChange={handleChange}
                            className={`w-full border rounded-lg p-3 ${
                              errors.message ? "border-red-500" : ""
                            }`}
                            rows={3}
                          />

                          {errors.message && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.message}
                            </p>
                          )}
                        </div>

                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-[#0B2C5F] text-white py-3 rounded-lg disabled:opacity-50"
                        >
                          {loading ? "Submitting..." : "Submit"}
                        </button>
                      </form>
                    </>
                  ) : (
                    <>
                      {/* SUCCESS SCREEN */}
                      <div className="flex flex-col items-center text-center py-10">
                        <div className="w-16 h-16 border-4 border-green-400 rounded-full flex items-center justify-center mb-4">
                          ✓
                        </div>
                        <h2 className="text-2xl font-bold text-[#0B2C5F] mb-2">
                          Appointment Request Submitted Successfully!
                        </h2>
                        <p className="text-gray-500">
                          Thank you for your interest. Our team will contact you
                          shortly.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
