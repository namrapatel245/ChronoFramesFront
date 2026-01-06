import AdminNavbar from "../components/AdminNavbar";

export default function AdminUploadUI({
    beforePreview,
    afterPreview,
    handleImage,
    category,
    setCategory,
    modelUsed,
    setModelUsed,
    prompt,
    setPrompt,
    tags,
    setTags,
    handleSubmit,
    loading
}) {
    return (
        <>
            <AdminNavbar />

            <main className="max-w-5xl mx-auto px-4 py-10">
                <h1 className="text-3xl font-semibold mb-8">
                    Upload New Prompt
                </h1>

                <div className="space-y-8">
                    {/* Images */}
                    <section className="bg-[#0f1424] border border-white/10 rounded-2xl p-6">
                        <h2 className="text-lg font-medium mb-4">
                            Before / After Images
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <UploadBox
                                label="Before Image"
                                preview={beforePreview}
                                onChange={(e) => handleImage(e, "before")}
                            />
                            <UploadBox
                                label="After Image"
                                preview={afterPreview}
                                onChange={(e) => handleImage(e, "after")}
                            />
                        </div>
                    </section>

                    {/* Metadata */}
                    <section className="bg-[#0f1424] border border-white/10 rounded-2xl p-6">
                        <h2 className="text-lg font-medium mb-4">
                            Prompt Details
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <Input
                                label="Category"
                                placeholder="Face Transformation"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            />

                            <Input
                                label="Model Used"
                                placeholder="Midjourney v6 / SDXL"
                                value={modelUsed}
                                onChange={(e) => setModelUsed(e.target.value)}
                            />
                        </div>

                        <div className="mt-4">
                            <Textarea
                                label="AI Prompt"
                                placeholder="Ultra realistic cinematic portrait..."
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                            />
                        </div>

                        <div className="mt-4">
                            <Input
                                label="Tags"
                                placeholder="face, cinematic, ai"
                                value={tags}
                                onChange={(e) => setTags(e.target.value)}
                            />
                        </div>
                    </section>

                    {/* Submit */}
                    <div className="flex justify-end">
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium disabled:opacity-50"
                        >
                            {loading ? "Uploading..." : "Publish Prompt"}
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}

/* ===== UI COMPONENTS ===== */

function UploadBox({ label, preview, onChange }) {
    return (
        <label className="relative flex items-center justify-center h-56 border border-dashed border-white/20 rounded-xl cursor-pointer hover:border-blue-500 transition overflow-hidden">
            {preview ? (
                <img src={preview} className="absolute inset-0 w-full h-full object-cover" />
            ) : (
                <div className="text-center text-sm text-gray-400">
                    <p>{label}</p>
                    <p className="mt-2 text-xs text-gray-500">
                        Click to upload
                    </p>
                </div>
            )}
            <input type="file" hidden onChange={onChange} />
        </label>
    );
}

function Input({ label, ...props }) {
    return (
        <div>
            <label className="text-sm text-gray-400">{label}</label>
            <input
                {...props}
                className="mt-1 w-full px-4 py-3 rounded-xl bg-[#0b0f19] border border-white/10 focus:outline-none focus:border-blue-500"
            />
        </div>
    );
}

function Textarea({ label, ...props }) {
    return (
        <div>
            <label className="text-sm text-gray-400">{label}</label>
            <textarea
                {...props}
                rows={6}
                className="mt-1 w-full px-4 py-3 rounded-xl bg-[#0b0f19] border border-white/10 focus:outline-none focus:border-blue-500"
            />
        </div>
    );
}
