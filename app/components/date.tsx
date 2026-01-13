'use client'

import { useState, useEffect } from "react";
import Image from "next/image";

interface DateInfo {
    day: string;
    date: string;
    name: string;
    address: string;
    arrival: string;
    pickup: string;
    time: string;
    image?: string;
}

export default function Date() {
    const [dateInfo, setDateInfo] = useState<DateInfo | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch date information from server
        fetch('/api/get-date')
            .then(res => res.json())
            .then(data => {
                setDateInfo(data.dateInfo);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching date info:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p>Loading...</p>
            </div>
        );
    }

    if (!dateInfo) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p>Unable to load date information</p>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-screen pt-20">
            <div className="max-w-2xl w-full px-8 text-center">
                <h1 className="text-3xl font-bold mb-8">Our Next Date</h1>
                {dateInfo.image && (
                    <div className="mb-8 flex justify-center">
                        <div className="relative w-full max-w-md aspect-video rounded-lg shadow-lg overflow-hidden">
                            <Image 
                                src={dateInfo.image} 
                                alt="Date" 
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                )}
                <div className="space-y-4 text-base">
                    <div>
                        <p className="font-semibold text-lg mb-2">{dateInfo.day}</p>
                        <p className="text-white">{dateInfo.date}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-lg mb-2">Locations</p>
                        <p className="text-white">{dateInfo.name}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-lg mb-2">Address</p>
                        <p className="text-white">{dateInfo.address}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-lg mb-2">Arrival</p>
                        <p className="text-white">{dateInfo.arrival}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-lg mb-2">Pickup Time</p>
                        <p className="text-white">{dateInfo.pickup}</p>
                    </div>
                </div>
                <div className="mt-8">
                    <p className="text-lg italic text-white">See you soon baby, I love you</p>
                </div>
            </div>
        </div>
    );
}