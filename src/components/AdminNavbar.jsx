import { useNavigate } from "react-router-dom";

export default function AdminNavbar() {
    const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-50 bg-[#0f1424] border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <div
                    onClick={() => navigate("/admin/posts")}
                    className="text-lg font-semibold cursor-pointer"
                >
                    ChronoFrames <span className="text-blue-400">Admin</span>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => navigate("/admin/upload")}
                        className="px-4 py-2 text-sm rounded-lg bg-white/10 hover:bg-white/20"
                    >
                        Upload
                    </button>

                    <button
                        onClick={() => {
                            localStorage.removeItem("token");
                            navigate("/admin/login");
                        }}
                        className="px-4 py-2 text-sm rounded-lg bg-red-600/80 hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
}
