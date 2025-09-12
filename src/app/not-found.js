'use client';

import Button from "@/components/ui/Button";
import Lottie from "lottie-react";
import Link from "next/link";
import notFoundAnimation from "/public/animations/not-found.json";

export default function NotFound() {
    return (
        <div className="min-h-[calc(100vh-5rem)] bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg w-full text-center">
                <div className="mb-8">
                    <Lottie
                        animationData={notFoundAnimation}
                        loop={true}
                        autoplay={true}
                        className="w-full h-80 mx-auto"
                    />
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                        Page Not Found
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        The page you're looking for doesn't exist or has been moved.
                        Don't worry, it happens to the best of us.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/">
                        <Button variant="primary" size="lg" className="font-semibold">Go Back Home</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};