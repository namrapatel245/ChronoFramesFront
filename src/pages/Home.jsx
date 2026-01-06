import { useEffect, useState } from "react";
import { fetchPrompts } from "../api/prompts";
import { useNavigate } from "react-router-dom";
import SkeletonTile from "../components/SkeletonTile";

export default function Home() {
    const [prompts, setPrompts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPrompts().then((data) => {
            setPrompts(data);
            setLoading(false);
        });
    }, []);

    return (
        <main className="max-w-[1400px] mx-auto px-3 py-6">
            {/* Masonry Grid */}
            <div
                className="
          columns-2
          sm:columns-3
          md:columns-4
          lg:columns-5
          gap-3
        "
            >
                {/* Skeletons */}
                {loading &&
                    Array.from({ length: 20 }).map((_, i) => (
                        <SkeletonTile key={i} />
                    ))}

                {/* Real Tiles */}
                {!loading &&
                    prompts.map((p) => (
                        <div
                            key={p._id}
                            onClick={() => navigate(`/prompt/${p._id}`)}
                            className="group mb-3 break-inside-avoid cursor-pointer"
                        >
                            <div className="relative rounded-xl overflow-hidden bg-black">
                                {/* AFTER (default) */}
                                <img
                                    src={p.afterImage}
                                    alt=""
                                    className="
                    w-full h-auto object-contain
                    transition-opacity duration-300
                    group-hover:opacity-0
                  "
                                    loading="lazy"
                                />

                                {/* BEFORE (hover) */}
                                <img
                                    src={p.beforeImage}
                                    alt=""
                                    className="
                    absolute inset-0
                    w-full h-auto object-contain
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity duration-300
                  "
                                    loading="lazy"
                                />

                                {/* Category label (subtle) */}
                                <div
                                    className="
                    absolute bottom-0 left-0 right-0
                    bg-black/50
                    opacity-0
                    group-hover:opacity-100
                    transition
                    px-3 py-2
                    text-[11px]
                    uppercase
                    tracking-wider
                    text-gray-300
                  "
                                >
                                    {p.category}
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
        </main>
    );
}
