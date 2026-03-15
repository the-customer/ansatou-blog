import Navbar from "../../components/Navbar";

export default function DashboardPage() {
  return (
    <div>
      <Navbar />


      <div className="max-w-6xl mx-auto px-4 py-6 flex gap-5">

        {/* <!-- Sidebar gauche --> */}
        <aside className="w-64 flex-shrink-0 space-y-4">
          {/* <!-- Carte profil --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="h-16 bg-blue-900"></div>
            <div className="px-4 pb-4 -mt-8">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-white">
                SM
              </div>
              <h3 className="font-bold text-gray-900 mt-2 text-sm">Sophie Martin</h3>
              <p className="text-xs text-gray-400">@sophie_martin</p>
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <div>
                  <p className="text-gray-400">Articles</p>
                  <p className="font-bold text-gray-900">24</p>
                </div>
                <div>
                  <p className="text-gray-400">Amis</p>
                  <p className="font-bold text-gray-900">156</p>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Navigation --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-blue-900 bg-blue-50 rounded-xl">
              <i className="ri-home-5-line text-base"></i>
              Fil d'actualité
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-xl">
              <i className="ri-user-line text-base"></i>
              Mon profil
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-xl">
              <i className="ri-article-line text-base"></i>
              Mes articles
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-xl">
              <i className="ri-group-line text-base"></i>
              Amis
            </a>
          </div>
        </aside>

        {/* <!-- Fil principal --> */}
        <main className="flex-1 min-w-0 space-y-4">

          {/* <!-- Boîte de création --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                SM
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Quoi de neuf, Sophie ?"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                        <i className="ri-image-line text-red-600"></i>
                        Photo
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                        <i className="ri-emotion-line text-amber-500"></i>
                        Emoji
                      </button>
                    </div>
                    <button className="px-5 py-2 bg-red-600 text-white rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors whitespace-nowrap">
                      Publier
                    </button>
                  </div>
              </div>
            </div>
          </div>

          {/* <!-- Filtres --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-1.5 flex gap-1">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-900 text-white shadow-sm text-sm font-semibold whitespace-nowrap">
              <i className="ri-apps-line"></i>
              Tout
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm font-semibold whitespace-nowrap">
              <i className="ri-user-line"></i>
              Mes posts
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm font-semibold whitespace-nowrap">
              <i className="ri-group-line"></i>
              Amis
            </button>
          </div>

          {/* <!-- Post Card 1 --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
            {/* <!-- Header --> */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 bg-indigo-500">
                  TL
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm leading-tight">Thomas Lefebvre</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs text-gray-400">@thomas_dev</span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-xs text-gray-400">Il y a 2 h</span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-xs flex items-center gap-0.5 text-emerald-600">
                      <i className="ri-global-line text-xs"></i>
                      Public
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Title --> */}
            <div className="px-5 pb-2">
              <h2 className="font-bold text-gray-900 text-base leading-snug">Les meilleures pratiques React en 2025</h2>
            </div>

            {/* <!-- Content --> */}
            <div className="px-5 pb-3">
              <p className="text-gray-600 text-sm leading-relaxed">Découvrez les nouvelles fonctionnalités de React 19 et comment optimiser vos applications pour de meilleures performances. Dans cet article, nous explorons les hooks avancés, la gestion d'état moderne et les patterns de composition...</p>
              <button className="text-red-600 text-xs font-semibold mt-1 hover:underline whitespace-nowrap">
                Voir plus
              </button>
            </div>

            {/* <!-- Image --> */}
            <div className="mx-5 mb-3 rounded-xl overflow-hidden h-52 bg-gray-100">
              <img src="https://readdy.ai/api/search-image?query=modern%20developer%20workspace%20with%20multiple%20monitors%20displaying%20code%20and%20React%20documentation%20in%20a%20bright%20minimalist%20office%20with%20plants%20and%20natural%20lighting%20professional%20tech%20atmosphere%20clean%20desk%20setup&width=600&height=400&seq=react2025&orientation=landscape" alt="React 2025" className="w-full h-full object-cover object-top"/>
            </div>

            {/* <!-- Stats --> */}
            <div className="px-5 py-2 flex items-center justify-between border-t border-gray-50">
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1">
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <i className="ri-heart-fill text-white text-xs"></i>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 ml-1">42</span>
                </div>
              </div>
              <span className="text-xs text-gray-400">12 commentaires</span>
            </div>

            {/* <!-- Actions avec popup réactions visible --> */}
            <div className="px-3 py-1 border-t border-gray-100 flex items-center gap-1">
              {/* <!-- Bouton réaction avec popup --> */}
              <div className="flex-1 relative">
                {/* <!-- Popup réactions (visible par défaut) --> */}
                <div className="absolute bottom-full left-0 mb-2 z-30">
                  <div className="bg-white rounded-full shadow-xl border border-gray-100 px-3 py-2 flex items-center gap-1">
                    <button className="group flex flex-col items-center">
                      <span className="text-2xl transition-transform duration-150 group-hover:scale-125 group-hover:-translate-y-1 leading-none">👍</span>
                      <span className="text-[10px] text-gray-500 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">J'aime</span>
                    </button>
                    <button className="group flex flex-col items-center">
                      <span className="text-2xl transition-transform duration-150 group-hover:scale-125 group-hover:-translate-y-1 leading-none">❤️</span>
                      <span className="text-[10px] text-gray-500 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">J'adore</span>
                    </button>
                    <button className="group flex flex-col items-center">
                      <span className="text-2xl transition-transform duration-150 group-hover:scale-125 group-hover:-translate-y-1 leading-none">😂</span>
                      <span className="text-[10px] text-gray-500 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">Haha</span>
                    </button>
                    <button className="group flex flex-col items-center">
                      <span className="text-2xl transition-transform duration-150 group-hover:scale-125 group-hover:-translate-y-1 leading-none">😮</span>
                      <span className="text-[10px] text-gray-500 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">Wow</span>
                    </button>
                    <button className="group flex flex-col items-center">
                      <span className="text-2xl transition-transform duration-150 group-hover:scale-125 group-hover:-translate-y-1 leading-none">😢</span>
                      <span className="text-[10px] text-gray-500 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">Triste</span>
                    </button>
                  </div>
                  {/* <!-- Petite flèche --> */}
                  <div className="w-3 h-3 bg-white border-b border-r border-gray-100 rotate-45 ml-6 -mt-1.5 shadow-sm"></div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-all text-sm font-semibold whitespace-nowrap">
                  <i className="ri-thumb-up-line text-base"></i>
                  J'aime
                </button>
              </div>

              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-all text-sm font-semibold whitespace-nowrap">
                <i className="ri-chat-3-line text-base"></i>
                Commenter
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-all text-sm font-semibold whitespace-nowrap">
                <i className="ri-share-forward-line text-base"></i>
                Partager
              </button>
            </div>
          </div>

          {/* <!-- Post Card 2 (avec réaction active) --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
            {/* <!-- Header --> */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 bg-pink-500">
                  MC
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm leading-tight">Marie Dubois</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs text-gray-400">@marie_design</span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-xs text-gray-400">Il y a 5 h</span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-xs flex items-center gap-0.5 text-emerald-600">
                      <i className="ri-global-line text-xs"></i>
                      Public
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Title --> */}
            <div className="px-5 pb-2">
              <h2 className="font-bold text-gray-900 text-base leading-snug">Design System : créer une cohérence visuelle</h2>
            </div>

            {/* <!-- Content --> */}
            <div className="px-5 pb-3">
              <p className="text-gray-600 text-sm leading-relaxed">Un design system bien conçu est la clé d'une expérience utilisateur cohérente. Voici mes conseils pour structurer vos composants, définir votre palette de couleurs et maintenir la cohérence à travers tous vos produits digitaux.</p>
            </div>

            {/* <!-- Image --> */}
            <div className="mx-5 mb-3 rounded-xl overflow-hidden h-52 bg-gray-100">
              <img src="https://readdy.ai/api/search-image?query=modern%20UI%20design%20system%20interface%20with%20color%20palette%20typography%20samples%20and%20component%20library%20displayed%20on%20large%20screen%20in%20creative%20studio%20with%20soft%20lighting%20and%20minimalist%20aesthetic&width=600&height=400&seq=designsys2025&orientation=landscape" alt="Design System" className="w-full h-full object-cover object-top"/>
            </div>

            {/* <!-- Stats --> */}
            <div className="px-5 py-2 flex items-center justify-between border-t border-gray-50">
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1">
                  <div className="flex -space-x-1">
                    <span className="text-base leading-none">❤️</span>
                  </div>
                  <span className="text-xs text-gray-500 ml-1">67</span>
                </div>
              </div>
              <span className="text-xs text-gray-400">23 commentaires</span>
            </div>

            {/* <!-- Actions --> */}
            <div className="px-3 py-1 border-t border-gray-100 flex items-center gap-1">
              <div className="flex-1 relative">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 transition-all text-sm font-semibold whitespace-nowrap">
                  <span className="text-base leading-none">❤️</span>
                  J'adore
                </button>
              </div>

              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-all text-sm font-semibold whitespace-nowrap">
                <i className="ri-chat-3-line text-base"></i>
                Commenter
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-all text-sm font-semibold whitespace-nowrap">
                <i className="ri-share-forward-line text-base"></i>
                Partager
              </button>
            </div>
          </div>

          {/* <!-- Post Card 3 (post de l'utilisateur avec menu visible) --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
            {/* <!-- Header --> */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 bg-emerald-500">
                  SM
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm leading-tight">Sophie Martin</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs text-gray-400">@sophie_martin</span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-xs text-gray-400">Il y a 1 j</span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-xs flex items-center gap-0.5 text-emerald-600">
                      <i className="ri-global-line text-xs"></i>
                      Public
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all">
                  <i className="ri-more-fill text-lg"></i>
                </button>
                {/* <!-- Menu dropdown (visible par défaut) --> */}
                <div className="absolute right-0 top-10 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-20 w-44">
                  <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 whitespace-nowrap">
                    <i className="ri-edit-line text-gray-500"></i>
                    Modifier
                  </button>
                  <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 whitespace-nowrap">
                    <i className="ri-delete-bin-line"></i>
                    Supprimer
                  </button>
                </div>
              </div>
            </div>

            {/* <!-- Title --> */}
            <div className="px-5 pb-2">
              <h2 className="font-bold text-gray-900 text-base leading-snug">Mon parcours dans le développement web</h2>
            </div>

            {/* <!-- Content --> */}
            <div className="px-5 pb-3">
              <p className="text-gray-600 text-sm leading-relaxed">Après 3 ans d'apprentissage intensif, je partage aujourd'hui mon expérience et les leçons que j'ai apprises. De débutante à développeuse confirmée, voici les étapes clés qui ont marqué mon évolution professionnelle.</p>
            </div>

            {/* <!-- Stats --> */}
            <div className="px-5 py-2 flex items-center justify-between border-t border-gray-50">
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1">
                  <div className="flex -space-x-1">
                    <span className="text-base leading-none">👍</span>
                  </div>
                  <span className="text-xs text-gray-500 ml-1">89</span>
                </div>
              </div>
              <span className="text-xs text-gray-400">34 commentaires</span>
            </div>

            {/* <!-- Actions --> */}
            <div className="px-3 py-1 border-t border-gray-100 flex items-center gap-1">
              <div className="flex-1 relative">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-amber-500 bg-red-50 hover:bg-red-100 transition-all text-sm font-semibold whitespace-nowrap">
                  <span className="text-base leading-none">👍</span>
                  J'aime
                </button>
              </div>

              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-all text-sm font-semibold whitespace-nowrap">
                <i className="ri-chat-3-line text-base"></i>
                Commenter
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-all text-sm font-semibold whitespace-nowrap">
                <i className="ri-share-forward-line text-base"></i>
                Partager
              </button>
            </div>
          </div>

        </main>

        {/* <!-- Sidebar droite --> */}
        <aside className="w-72 flex-shrink-0 space-y-4">

          {/* <!-- Contacts en ligne --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900 text-sm">Contacts en ligne</h3>
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="relative">
                  <div className="w-9 h-9 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                    TL
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-xs truncate">Thomas Lefebvre</p>
                  <p className="text-[11px] text-emerald-600">En ligne</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="relative">
                  <div className="w-9 h-9 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                    MD
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-xs truncate">Marie Dubois</p>
                  <p className="text-[11px] text-emerald-600">En ligne</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="relative">
                  <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                    LB
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-xs truncate">Lucas Bernard</p>
                  <p className="text-[11px] text-emerald-600">En ligne</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="relative">
                  <div className="w-9 h-9 bg-violet-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                    CR
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-xs truncate">Camille Rousseau</p>
                  <p className="text-[11px] text-emerald-600">En ligne</p>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Tendances --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <h3 className="font-bold text-gray-900 text-sm mb-3">Tendances</h3>
            <div className="space-y-3">
              <div className="hover:bg-gray-50 p-2 rounded-lg cursor-pointer">
                <p className="font-semibold text-gray-900 text-xs leading-tight mb-1">Mon parcours dans le développement web</p>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                  <span>Sophie Martin</span>
                  <span>·</span>
                  <span className="flex items-center gap-0.5">
                    <i className="ri-heart-fill text-red-500"></i>
                    89
                  </span>
                </div>
              </div>
              <div className="hover:bg-gray-50 p-2 rounded-lg cursor-pointer">
                <p className="font-semibold text-gray-900 text-xs leading-tight mb-1">Design System : créer une cohérence visuelle</p>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                  <span>Marie Dubois</span>
                  <span>·</span>
                  <span className="flex items-center gap-0.5">
                    <i className="ri-heart-fill text-red-500"></i>
                    67
                  </span>
                </div>
              </div>
              <div className="hover:bg-gray-50 p-2 rounded-lg cursor-pointer">
                <p className="font-semibold text-gray-900 text-xs leading-tight mb-1">Les meilleures pratiques React en 2025</p>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                  <span>Thomas Lefebvre</span>
                  <span>·</span>
                  <span className="flex items-center gap-0.5">
                    <i className="ri-heart-fill text-red-500"></i>
                    42
                  </span>
                </div>
              </div>
              <div className="hover:bg-gray-50 p-2 rounded-lg cursor-pointer">
                <p className="font-semibold text-gray-900 text-xs leading-tight mb-1">TypeScript : les nouveautés 2025</p>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                  <span>Lucas Bernard</span>
                  <span>·</span>
                  <span className="flex items-center gap-0.5">
                    <i className="ri-heart-fill text-red-500"></i>
                    38
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Suggestions d'amis --> */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <h3 className="font-bold text-gray-900 text-sm mb-3">Suggestions d'amis</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                  AB
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-xs truncate">Antoine Blanc</p>
                  <p className="text-[11px] text-gray-400">12 amis en commun</p>
                </div>
                <button className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors whitespace-nowrap">
                  Ajouter
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                  EL
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-xs truncate">Emma Laurent</p>
                  <p className="text-[11px] text-gray-400">8 amis en commun</p>
                </div>
                <button className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors whitespace-nowrap">
                  Ajouter
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                  NP
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-xs truncate">Nicolas Petit</p>
                  <p className="text-[11px] text-gray-400">5 amis en commun</p>
                </div>
                <button className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors whitespace-nowrap">
                  Ajouter
                </button>
              </div>
            </div>
          </div>

        </aside>

      </div>

    </div>
  )
}
