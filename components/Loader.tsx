export default function Loader() {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
            <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-orange-500/20 border-t-orange-500 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl animate-pulse">🔥</span>
                </div>
            </div>
            <p className="text-orange-400 font-semibold text-lg animate-pulse">
                Roasting your CV...
            </p>
            <p className="text-zinc-500 text-sm">
                Our AI HR recruiter is judging you brutally
            </p>
        </div>
    );
}
