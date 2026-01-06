import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

export default function AdminEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [prompt, setPrompt] = useState("");
    const [category, setCategory] = useState("");
    const [tags, setTags] = useState("");
    const [modelUsed, setModelUsed] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetch(`http://localhost:5000/api/prompts/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setPrompt(data.prompt);
                setCategory(data.category);
                setTags(data.tags.join(","));
                setModelUsed(data.modelUsed);
            });
    }, [id]);

    const updatePost = async () => {
        const res = await fetch(
            `http://localhost:5000/api/prompts/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    prompt,
                    category,
                    tags: tags.split(","),
                    modelUsed
                })
            }
        );

        if (res.ok) {
            alert("Updated successfully");
            navigate("/admin/posts");
        } else {
            alert("Update failed");
        }
    };

    return (
        <>
            <AdminNavbar />

            <div className="max-w-4xl mx-auto p-6 space-y-4">
                <h1 className="text-2xl font-bold">Edit Post</h1>

                <input
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
                    placeholder="Category"
                />

                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={6}
                    className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
                />

                <input
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
                    placeholder="Tags"
                />

                <input
                    value={modelUsed}
                    onChange={(e) => setModelUsed(e.target.value)}
                    className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
                    placeholder="Model Used"
                />

                <button
                    onClick={updatePost}
                    className="bg-white text-black px-4 py-2 rounded"
                >
                    Save Changes
                </button>
            </div>
        </>
    );
}
