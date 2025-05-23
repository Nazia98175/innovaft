import Image from "next/image";
import { FBIcon, InstaIcon, UtubeIcon, XIcon } from "../common/Icons";
import time from "../../../public/images/time.png"

export default function FindUsSection() {
    return (
        <section className="bg-white py-12 px-4 md:px-16 my-[120px]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                {/* Left Content */}
                <div>
                    <div className="text-[#3A5AFF] font-medium text-[18px] leading-[100%]">Our Office</div>
                    <h2 className="mt-2.5 font-semibold text-[48px]">
                        Find Us <span className="text-[#3A5AFF]">Easily</span>
                    </h2>
                    <p className="mt-4 font-normal text-base text-[#4F4F4F] leading-[150%] max-w-[437px]">
                        We’re located in the heart of innovation. Whether you’re visiting us for collaboration, consultation, or
                        coffee — we’re easy to find!
                    </p>

                    {/* Info Card */}
                    <div className="bg-[#EDF0FF] rounded-[20px] w-full max-w-[558px] shadow-md relative mt-[70px] border border-[#3A5AFF33]">
                        <div className="flex justify-between mb-4">
                            <span className="font-medium text-[18px] flex items-center justify-center bg-white rounded-br-[20px] rounded-tl-[20px] py-2.5 px-[18px]">Company Info</span>
                            <div className="flex space-x-3 text-blue-600 text-xl mt-4 me-4">
                                <span className="hover:animate-spin cursor-pointer"> <InstaIcon /></span>
                                <span className="hover:animate-spin cursor-pointer"> <UtubeIcon /></span>
                                <span className="hover:animate-spin cursor-pointer">  <FBIcon /></span>
                                <span className="hover:animate-spin cursor-pointer"><XIcon /></span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mx-4 mb-4 mt-10">
                            <div className="space-y-2">
                                <h4 className="text-[#151515] font-medium text-[22px] leading-[120%]">Business Hours</h4>
                                <div className="mt-[18px]">
                                    <p className="text-base font-medium text-[#4F4F4F] leading-[100%]">Monday – Friday: 10:00 AM to 7:00 PM</p>
                                    <p className="text-base font-medium text-[#4F4F4F] leading-[100%] my-1">Saturday: 10:00 AM to 2:00 PM</p>
                                    <p className="text-base font-medium text-[#4F4F4F] leading-[100%]">Sunday: Closed</p>
                                </div>
                            </div>
                            <Image
                                src={time}
                                alt="robot"
                                className="w-[152px] h-[152px]"
                            />
                        </div>
                    </div>
                </div>

                {/* Right Content - Map */}
                <div className="w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-lg">
                    <iframe
                        class="w-full h-full"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.641018830516!2d76.175622!3d29.149187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d5460d7be3f6d%3A0x24e18a1cc93fd231!2sHisar%2C%20Haryana!5e0!3m2!1sen!2sin!4v1668348379999!5m2!1sen!2sin"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}
