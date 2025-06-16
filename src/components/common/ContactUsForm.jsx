import React from 'react';

function ContactUsForm() {
  return (
    <div className="bg-white">
      {/* Contact Form Section */}
      <div className="max-w-[1140px] w-full mx-auto flex flex-col md:flex-row justify-between items-center py-6 px-4  lg:my-[120px] gap-10">
        <div className="w-full md:w-7/12">
          <h2 className="font-semibold text-[40px] text-black">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="text-[#01030A] font-normal text-base mt-4 opacity-[70%] leading-[150%] max-w-[558px]">
            We'd love to hear from you! Whether you have questions about our
            services, need assistance with a project, or simply want to say
            hello, feel free to reach out to us using the contact information
            below.
          </p>
        </div>

        <form className="w-full md:w-5/12 bg-[#F3F5FA] shadow-md rounded-[16px] px-4 py-6 space-y-4 h-full">
          {/* Name and Mobile */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-black mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                placeholder="Name"
                className="w-full px-4 py-4 rounded-full bg-white outline-none text-base font-normal"
              />
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium text-black mb-1">
                Mobile no. <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                placeholder="Mobile no."
                className="w-full px-4 py-4 rounded-full bg-white outline-none text-base font-normal text-[#01030A]"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              required
              type="email"
              placeholder="Email"
              className="w-full px-4 py-4 rounded-full bg-white outline-none text-base font-normal text-[#01030A]"
            />
          </div>

          {/* Message */}
          <div>
            <textarea
              required
              rows="4"
              placeholder="Write your message..."
              className="w-full px-4 py-4 rounded-xl bg-white outline-none text-base font-normal text-[#01030A] resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 font-bold text-base rounded-[500px] text-white button transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Assist Section */}
      <div className="max-w-[1140px] w-full mx-auto px-4 md:pb-15">
        <div className="text-left mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">

          {/* Text Side */}
          <div className="w-full  lg:w-5/12">
            <h2 className="text-[28px] sm:text-[32px] md:text-[30px] lg:text-[40px] font-semibold text-black leading-tight">
              We are always <br className="hidden md:block" />
              happy to assist you
            </h2>
          </div>

          {/* Cards Side */}
          <div className="w-full lg:w-7/12 flex flex-col sm:flex-row gap-6">
            {/* Email Card */}
            <div
              style={{ boxShadow: '0px 4px 50px rgba(0, 0, 0, 0.12)' }}
              className="bg-white rounded-[12px] p-6 sm:p-8 w-full sm:w-[48%] h-auto"
            >
              <h3 className="text-[18px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-semibold text-black">
                Email Address
              </h3>
              <div className="h-[3px] w-[27px] bg-black my-4 sm:my-6"></div>
              <p className="text-[18px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-semibold text-black md:break-words xl:whitespace-nowrap">
                contact@innovaft.com
              </p>
              <p className="text-[16px] sm:text-[18px] md:text-[20px] text-black font-normal mt-4">
                Assistance hours: <br />
                Monday - Friday 9 am to 6 pm EST
              </p>
            </div>

            {/* Number Card */}
            <div
              style={{ boxShadow: '0px 4px 50px rgba(0, 0, 0, 0.12)' }}
              className="bg-white rounded-[12px] p-6 sm:p-8 w-full sm:w-[48%] h-auto"
            >
              <h3 className="text-[18px] sm:text-[20px] md:text-[20px] lg:text-[20px] font-semibold text-black">
                Contact Number
              </h3>
              <div className="h-[3px] w-[27px] bg-black my-4 sm:my-6"></div>
              <p className="text-[18px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-semibold text-black">
                91142 44000
              </p>
              <p className="text-[16px] sm:text-[18px] md:text-[20px] text-black font-normal mt-4">
                Assistance hours: <br />
                Monday - Friday 9 am to 6 pm EST
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default ContactUsForm;
