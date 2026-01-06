import {
    ReactCompareSlider,
    ReactCompareSliderImage
} from "react-compare-slider";

export default function ImageCompare({ before, after }) {
    return (
        <div className="relative rounded-2xl overflow-hidden border border-white/10">
            <ReactCompareSlider
                position={50}
                itemOne={
                    <ReactCompareSliderImage
                        src={before}
                        alt="Before"
                        className="object-contain"
                    />
                }
                itemTwo={
                    <ReactCompareSliderImage
                        src={after}
                        alt="After"
                        className="object-contain"
                    />
                }
                handle={
                    <div className="flex items-center justify-center h-full">
                        <div className="w-[2px] h-full bg-white/60" />
                        <div className="absolute w-9 h-9 rounded-full bg-white text-black shadow-lg flex items-center justify-center text-xs font-semibold">
                            ⇆
                        </div>
                    </div>
                }
                className="group"
            />

            {/* Labels */}
            <span className="absolute top-3 left-3 text-[11px] uppercase tracking-wider bg-black/60 px-3 py-1 rounded-full">
                Before
            </span>
            <span className="absolute top-3 right-3 text-[11px] uppercase tracking-wider bg-black/60 px-3 py-1 rounded-full">
                After
            </span>
        </div>
    );
}
