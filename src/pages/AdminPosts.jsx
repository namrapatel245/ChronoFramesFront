import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";

export default function AdminPosts() {
    const [posts, setPosts] = useState([]);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetch("http://localhost:5000/api/prompts")
            .then((r) => r.json())
            .then(setPosts);
    }, []);

    const remove = async (id) => {
        if (!confirm("Delete this post?")) return;

        await fetch(`http://localhost:5000/api/prompts/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });

        setPosts(posts.filter((p) => p._id !== id));
    };

    return (
        <>
            <AdminNavbar />

            <main className="max-w-[1400px] mx-auto px-3 py-6">
                <div
                    className="
            columns-2
            sm:columns-3
            md:columns-4
            lg:columns-5
            gap-3
          "
                >
                    {posts.map((p) => (
                        <div
                            key={p._id}
                            className="mb-3 break-inside-avoid group relative"
                        >
                            <img
                                src={p.afterImage}
                                className="w-full h-auto rounded-xl"
                            />

                            {/* Admin overlay */}
                            <div
                                className="
                  absolute inset-0
                  bg-black/60
                  opacity-0
                  group-hover:opacity-100
                  transition
                  flex items-end
                "
                            >
                                <div className="p-3 w-full flex justify-between text-xs">
                                    <span>{p.category}</span>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() =>
                                                window.location.href = `/admin/edit/${p._id}`
                                            }
                                            className="hover:underline"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => remove(p._id)}
                                            className="text-red-400 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </>
    );
}
