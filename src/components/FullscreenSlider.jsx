import ImageCompare from "./ImageCompare";

export default function FullscreenSlider({ data, onClose }) {
    return (
        <div className="fixed inset-0 z-50 bg-black">
            <button
                onClick={onClose}
                className="absolute top-4 right-4 z-50 bg-white text-black px-4 py-2 rounded-lg"
            >
                Close ✕
            </button>

            <ImageCompare
                before={data.before}
                after={data.after}
                fullscreen={true}
            />
        </div>
    );
}
