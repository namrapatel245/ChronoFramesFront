export default function SkeletonTile() {
    return (
        <div className="mb-3 break-inside-avoid">
            <div className="w-full rounded-xl bg-white/5 animate-pulse">
                <div className="w-full h-48 sm:h-56 md:h-64 rounded-xl" />
            </div>
        </div>
    );
}
