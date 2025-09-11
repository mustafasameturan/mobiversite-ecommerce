'use client';

import Lottie from "lottie-react";
import loadingAnimation from "@/assets/lottie/loading.json";

export default function Loading() {
    return (
        <div className="flex items-center justify-center min-h-[400px] w-full">
            <div className="w-32 h-32">
                <Lottie 
                    animationData={loadingAnimation} 
                    loop={true}
                    autoplay={true}
                    style={{ width: '100%', height: '100%' }}
                />
            </div>
        </div>
    );
}