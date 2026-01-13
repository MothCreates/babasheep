import Image from "next/image";

export default function Warning( { setShowWarning }: { setShowWarning: (showWarning: boolean) => void } ) {
    return (
    <div className="flex flex-col items-center justify-center h-screen">
        <div className="mb-6 flex justify-center">
            <div className="relative w-48 h-48 rounded-lg overflow-hidden">
                <Image 
                    src="/sleepy-sheep.png" 
                    alt="Sleepy Sheep" 
                    fill
                    className="object-contain"
                />
            </div>
        </div>
        <h1 className="text-4xl text-center font-bold mb-6">WARNING</h1>
        <p className="text-lg text-center mb-4">Only the sleepiest of sheeps are allowed to enter this site.</p>
        <div className="flex flex-row gap-2 justify-center">
        <button className="bg-blue-300 text-white p-2 rounded-md">I am not a babasheep</button>
        <button onClick={() => setShowWarning(false)} className="bg-blue-300 text-white p-2 rounded-md">I am a babasheep</button>
        </div>
    </div>

    )
}