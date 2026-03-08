import { Home, Users, Video, Store, Bell, MessageCircle, Menu, Search, Newspaper, CircleGauge } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="bg-red-100 border-b border-gray-200 h-16 flex items-center justify-between px-4">

            {/* LEFT */}
            <div className="flex items-center gap-3 w-1/4">

                <div className="text-blue-600 text-xl font-bold">
                    MyApp
                </div>

                <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 w-full">
                    <Search size={18} className="text-gray-500" />
                    <input
                        type="text"
                        placeholder="Rechercher..."
                        className="bg-transparent outline-none ml-2 text-sm w-full"
                    />
                </div>

            </div>


            {/* CENTER */}
            <div className="flex items-center gap-8">

                <Link to="/dashboard" className="h-12 w-12 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-600">
                    <CircleGauge size={24} />
                </Link>

                <Link to="/friends" className="h-12 w-12 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-600">
                    <Users size={24} />
                </Link>

                <Link to="/articles" className="h-12 w-12 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-600">
                    <Newspaper size={24} />
                </Link>

                {/* <button className="h-12 w-12 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-600">
                    <Store size={24} />
                </button> */}

            </div>


            {/* RIGHT */}
            <div className="flex items-center gap-3 w-1/4 justify-end">

                <button className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200">
                    <Menu size={20} />
                </button>

                <button className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200">
                    <MessageCircle size={20} />
                </button>

                <button className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200">
                    <Bell size={20} />
                </button>

                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full cursor-pointer">
                    <img
                        src="https://i.pravatar.cc/30"
                        alt="avatar"
                        className="w-7 h-7 rounded-full"
                    />
                    <span className="text-sm font-medium">
                        Aly
                    </span>
                </div>

            </div>

        </header>
    );
}