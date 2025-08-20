"use client";
import React, { useState } from "react";

const defaultFormState = {
  name: {
    value: "",
    error: "",
  },
  email: {
    value: "",
    error: "",
  },
  message: {
    value: "",
    error: "",
  },
};
export const Contact = () => {
  const [formData, setFormData] = useState(defaultFormState);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Write your submit logic here
    console.log(formData);
  };
  return (
    <div className="space-y-6">
      {/* Contact Information */}
      <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200">
        <h3 className="font-semibold text-neutral-900 mb-4">Direct Contact</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-neutral-600">📧</span>
            <a 
              href="mailto:adekeyetopeaiexpert@gmail.com" 
              className="text-neutral-700 hover:text-neutral-900 transition-colors"
            >
              adekeyetopeaiexpert@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-neutral-600">📱</span>
            <a 
              href="tel:+19402819456" 
              className="text-neutral-700 hover:text-neutral-900 transition-colors"
            >
              +1 (940) 281-9456
            </a>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div>
        <h3 className="font-semibold text-neutral-900 mb-4">Send a Message</h3>
        <form className="form" onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row justify-between gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-200 px-2 py-2 rounded-md text-sm text-neutral-700 w-full"
              value={formData.name.value}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  name: {
                    value: e.target.value,
                    error: "",
                  },
                });
              }}
            />
            <input
              type="email"
              placeholder="Your email address"
              className="bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-200 px-2 py-2 rounded-md text-sm text-neutral-700 w-full"
              value={formData.email.value}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  email: {
                    value: e.target.value,
                    error: "",
                  },
                });
              }}
            />
          </div>
          <div>
            <textarea
              placeholder="Your Message"
              rows={10}
              className="bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-200 px-2 mt-4 py-2 rounded-md text-sm text-neutral-700 w-full"
              value={formData.message.value}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  message: {
                    value: e.target.value,
                    error: "",
                  },
                });
              }}
            />
          </div>
          <button
            className="w-full px-2 py-2 mt-4 bg-neutral-100 rounded-md font-bold text-neutral-500"
            type="submit"
          >
            Submit{" "}
          </button>
        </form>
      </div>
    </div>
  );
};
