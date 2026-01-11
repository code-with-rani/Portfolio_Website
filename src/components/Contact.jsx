import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);

    // Prepare form data for Web3Forms
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    formData.append("access_key", "33401e38-af39-4490-97ff-f37eeddaa063"); // Your Web3Forms API key

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Form Submitted Successfully");
        reset(); // Reset form fields
      } else {
        toast.error("Something went wrong. Try again!");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error submitting form!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      name="Contact"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
    >
      <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
      <span>Please fill out the form below to contact me</span>
      <div className="flex flex-col items-center justify-center mt-5">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-slate-200 w-96 px-8 py-6 rounded-xl"
        >
          <h1 className="text-xl font-semibold mb-4">Send Your Message</h1>

          {/* Full Name */}
          <div className="flex flex-col mb-4">
            <label className="block text-gray-700">Full Name</label>
            <input
              {...register("name", { required: true })}
              className="shadow rounded-lg border py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
              placeholder="Enter your full name"
            />
            {errors.name && <span className="text-red-500">This field is required</span>}
          </div>

          {/* Email */}
          <div className="flex flex-col mb-4">
            <label className="block text-gray-700">Email Address</label>
            <input
              {...register("email", { required: true })}
              className="shadow rounded-lg border py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
              placeholder="Enter your email address"
            />
            {errors.email && <span className="text-red-500">This field is required</span>}
          </div>

          {/* Message */}
          <div className="flex flex-col mb-4">
            <label className="block text-gray-700">Message</label>
            <textarea
              {...register("message", { required: true })}
              className="shadow rounded-lg border py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
              placeholder="Enter your message"
            />
            {errors.message && <span className="text-red-500">This field is required</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`bg-black text-white rounded-xl px-3 py-2 hover:bg-slate-700 duration-300 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
