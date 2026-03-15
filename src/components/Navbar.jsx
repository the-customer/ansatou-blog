import { Home, Users, Video, Store, Bell, MessageCircle, Menu, Search, Newspaper, CircleGauge, CirclePlus, BellDot } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* <!-- Logo --> */}
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-blue-900 rounded-xl flex items-center justify-center">
                        <i className="ri-quill-pen-fill text-white text-lg"></i>
                    </div>
                    <span className="font-bold text-xl text-blue-900">Blog</span>
                </div>

                {/* <!-- Barre de recherche --> */}
                <div className="flex-1 max-w-md mx-8">
                    <div className="relative">
                        <Search className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm"/>
                        <input
                            type="text"
                            placeholder="Rechercher des articles, des amis..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* <!-- Navigation icônes --> */}
                <div className="flex items-center gap-1">
                    <a href="#" className="w-10 h-10 flex items-center justify-center text-blue-900 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                        <Home className="ri-home-5-fill text-xl"/>
                    </a>
                    <a href="#" className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">
                        <Users className="ri-group-line text-xl"/>
                    </a>
                    <a href="#" className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">
                        <Newspaper className="ri-article-line text-xl"/>
                    </a>
                </div>

                {/* <!-- Bouton Publier --> */}
                <button className="ml-4 px-5 py-2.5 bg-red-600 text-white rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors whitespace-nowrap">
                    Publier
                </button>

                {/* <!-- Notifications --> */}
                <div className="ml-3 relative">
                    <button className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-xl transition-colors relative">
                        <BellDot className="ri-notification-3-line text-xl"/>
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                </div>

                {/* <!-- Avatar + Menu --> */}
                <div className="ml-3 relative">
                    <button className="flex items-center gap-2 hover:bg-gray-50 rounded-xl px-2 py-1.5 transition-colors">
                        <div className="w-9 h-9 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            SM
                        </div>
                        <i className="ri-arrow-down-s-line text-gray-500"></i>
                    </button>

                    {/* <!-- Dropdown Menu (visible par défaut) --> */}
                    <div className="absolute right-0 top-12 bg-white rounded-xl shadow-xl border border-gray-100 py-2 w-56 z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                            <p className="font-semibold text-gray-900 text-sm">Sophie Martin</p>
                            <p className="text-xs text-gray-400">@sophie_martin</p>
                        </div>
                        <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                            <i className="ri-user-line text-gray-500"></i>
                            Mon profil
                        </a>
                        <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                            <i className="ri-settings-3-line text-gray-500"></i>
                            Paramètres
                        </a>
                        <div className="border-t border-gray-100 mt-1 pt-1">
                            <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                                <i className="ri-logout-box-line"></i>
                                Déconnexion
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}