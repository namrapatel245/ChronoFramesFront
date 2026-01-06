import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ImageCompare from "../components/ImageCompare";
import { fetchPromptById } from "../api/prompts";

export default function PromptDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [liking, setLiking] = useState(false);

    useEffect(() => {
        fetchPromptById(id)
            .then(setData)
            .finally(() => setLoading(false));
    }, [id]);

    const handleLike = async () => {
        if (!data || liking) return;
        setLiking(true);

        setData((prev) => ({
            ...prev,
            likes: (prev.likes || 0) + 1
        }));

        try {
            const res = await fetch(
                `http://localhost:5000/api/prompts/${data._id}/like`,
                { method: "POST" }
            );
            const updated = await res.json();
            setData(updated);
        } catch {
            setData((prev) => ({
                ...prev,
                likes: Math.max((prev.likes || 1) - 1, 0)
            }));
        } finally {
            setLiking(false);
        }
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex items-center justify-center text-gray-500 text-sm">
                Loading…
            </div>
        );
    }

    if (!data) {
        return (
            <div className="h-[60vh] flex items-center justify-center text-gray-500 text-sm">
                Not found
            </div>
        );
    }

    return (
        <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
            {/* Back */}
            <button
                onClick={() => navigate(-1)}
                className="text-xs text-gray-500 hover:text-white"
            >
                ← Back
            </button>

            {/* Image (hero) */}
            <ImageCompare
                before={data.beforeImage}
                after={data.afterImage}
            />

            {/* Meta */}
            <div className="flex items-center gap-4 text-xs text-gray-400">
                <span className="uppercase tracking-wider">
                    {data.category}
                </span>
                <span>👁 {data.views}</span>
                <span>❤️ {data.likes}</span>
            </div>

            {/* Prompt */}
            <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed">
                    {data.prompt}
                </pre>

                <div className="mt-4 flex gap-4 text-xs">
                    <button
                        onClick={() =>
                            navigator.clipboard.writeText(data.prompt)
                        }
                        className="text-blue-400 hover:underline"
                    >
                        Copy prompt
                    </button>

                    <button
                        onClick={handleLike}
                        disabled={liking}
                        className="text-red-400 hover:underline disabled:opacity-50"
                    >
                        Like
                    </button>
                </div>
            </div>
        </main>
    );
}
