'use client'
import React from "react";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export const ThankingPage = () => {

    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push('/');
        }, 5000);

        return () => clearTimeout(timer); // Cleanup
    }, [router]);
    return (

        <div className="p-6 max-w-md w-full text-center mx-auto">
            {/* Heading */}
            <h2 className="font-bold text-3xl md:text-[34px] text-light-Black">Getting in Touch!</h2>

            {/* Subheading */}
            <p className="text-lg mt-3 font-normal md:text-base text-grey-neutral">
                Thank you for reaching out to Innovaft Code Pvt. Ltd. — we truly appreciate your interest.
            </p>

            {/* Image */}
            <img
                src="/images/thank you.png"
                alt="Thank You"
                className="mx-auto mt-8 w-60 md:w-72"
            />
        </div>
    );
}


