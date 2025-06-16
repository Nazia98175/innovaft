import { CompanyIcon, EmailIcon, PhoneIcon, ProfileIcon } from "./Icons";


export default function ProjectQuoteForm() {
    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
            <div className="max-w-xl w-full">
                <h2 className="text-2xl md:text-[34px] font-bold text-center text-black mb-2">
                    Get a project quote
                </h2>
                <p className="text-center text-[#6F6C90] mt-3">
                    Please fill the form below to receive a quote for your project.<br />
                    Feel free to add as much detail as needed.
                </p>

                <div
                    style={{ boxShadow: '0px 5px 16px 0px rgba(8, 15, 52, 0.06)' }}
                    className="bg-white rounded-2xl p-6 md:p-10 mt-10"
                >
                    {/* Step Indicator */}
                    <div className="flex items-center mb-6">
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-[#4A3AFF] ms-3 text-white flex items-center justify-center rounded-full text-sm font-medium">1</div>
                             <div className="w-[98px] h-[6px] bg-[#EFF0F6] rounded-[40px] mx-2"></div>
                        </div>
                        <div className="w-8 h-8 bg-[#EFF0F6] text-[#6F6C90] flex items-center justify-center rounded-full text-sm font-medium">2</div>
                       <div className="w-[98px] h-[6px] bg-[#EFF0F6] rounded-[40px] mx-3"></div>
                       
                        <div className="w-8 h-8 bg-[#EFF0F6] text-[#6F6C90] flex items-center justify-center rounded-full text-sm font-medium">3</div>
                       <div className="w-[98px] h-[6px] bg-[#EFF0F6] rounded-[40px] mx-3"></div>
                        <div className="w-8 h-8 bg-[#EFF0F6] text-[#6F6C90] flex items-center justify-center rounded-full text-sm font-medium">4</div>
                    </div>

                    <div className="w-full h-[1px] bg-[#D9DBE9]"></div>

                    {/* Contact Info */}
                    <div className="mt-[64px]">
                        <h3 className="text-[24px] font-semibold text-[#170F49]">Contact details</h3>
                        <p className="text-[18px] font-normal text-[#6F6C90] mt-1">
                            Lorem ipsum dolor sit amet consectetur adipisc.
                        </p>
                    </div>

                    <form className="space-y-4 mt-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="mb-[18px] text-[#170F49] font-medium text-[18px]">Name</p>
                                <div className="w-full border rounded-full border-[#EFF0F6] px-4 py-3 text-sm text-gray-700 outline-none flex justify-between">
                                    <input
                                        type="text"
                                        placeholder="John Carter"
                                    />
                                    <ProfileIcon />
                                </div>
                            </div>
                            <div className="relative">
                                <p className="mb-[18px] text-[#170F49] font-medium text-[18px]">Email</p>
                                <div className="w-full border rounded-full border-[#EFF0F6] px-4 py-3 text-sm text-gray-700 outline-none flex justify-between">
                                    <input
                                        type="text"
                                        placeholder="John Carter"
                                    />
                                    <EmailIcon />
                                </div>

                            </div>
                            <div className="relative mt-[44px]">
                                <p className="mb-[18px] text-[#170F49] font-medium text-[18px]">Phone Number</p>
                                <div className="w-full border rounded-full border-[#EFF0F6] px-4 py-3 text-sm text-gray-700 outline-none flex justify-between">
                                    <input
                                        type="text"
                                        placeholder="John Carter"
                                    />
                                    <PhoneIcon />
                                </div>

                            </div>
                            <div className="relative mt-[44px]">
                                <p className="mb-[18px] text-[#170F49] font-medium text-[18px]">Company</p>
                                <div className="w-full border rounded-full border-[#EFF0F6] px-4 py-3 text-sm text-gray-700 outline-none flex justify-between">
                                    <input
                                        type="text"
                                        placeholder="John Carter"
                                    />
                                    <CompanyIcon />
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="flex justify-end mt-6">
                    <button
                        type="submit"
                        className="button text-white font-semibold text-sm px-6 py-3 rounded-full shadow"
                    >
                        Next step
                    </button>
                </div>
            </div>
        </div>
    );
}
