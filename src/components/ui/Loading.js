'use client';

import Lottie from "lottie-react";
import loadingAnimation from "/public/animations/loading.json";

export default function Loading() {
    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-5rem)] w-full">
            <div className="w-32 h-32">
                <Lottie 
                    animationData={loadingAnimation} 
                    loop={true}
                    autoplay={true}
                    style={{ width: '18rem', height: '18rem' }}
                />
            </div>
        </div>
    );
}