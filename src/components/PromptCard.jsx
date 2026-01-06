import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ImageCompare from "./ImageCompare";
import FullscreenSlider from "./FullscreenSlider";

export default function PromptCard({ data }) {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const copyPrompt = (e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(data.prompt);
        alert("Prompt copied!");
    };

    return (
        <>
            <div
                onClick={() => navigate(`/prompt/${data.id}`)}
                className="bg-gray-900 rounded-2xl p-4 space-y-3 cursor-pointer hover:ring-1 hover:ring-gray-700"
            >
                <ImageCompare
                    before={data.before}
                    after={data.after}
                    onClick={(e) => {
                        e.stopPropagation();
                        setOpen(true);
                    }}
                />

                <span className="text-xs bg-gray-800 px-3 py-1 rounded-full">
                    {data.category}
                </span>

                <p className="text-sm text-gray-300 line-clamp-2">
                    {data.prompt}
                </p>

                <button
                    onClick={copyPrompt}
                    className="w-full bg-white text-black py-2 rounded-lg hover:bg-gray-200"
                >
                    Copy Prompt
                </button>
            </div>

            {open && (
                <FullscreenSlider
                    data={data}
                    onClose={() => setOpen(false)}
                />
            )}
        </>
    );
}
