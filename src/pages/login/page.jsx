import { useState } from "react"
import { mockUsers } from "../../mocks/users";
import { useNavigate } from "react-router-dom";
import { mockApi } from "../../services/mockApi";
import { Loader, UserKey } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    

    if (!username || !password) {
      setError("Login et mot de passe requis!");
      return;
    }
    setLoading(true);

    try {
      const user = login(username,password)
      navigate("/dashboard")
    } catch (error) {
      console.log(error.mockUsers)
      setError(error.message);
    } finally {
      console.log("Sdflksdjfl")
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* <!-- Panneau gauche — image + branding --> */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://french.ahram.org.eg/media/news/2024/7/30/2024-638579247018890910-889.jpg"
          alt="Paris"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />


        {/* <!-- Bande tricolore verticale --> */}
        <div className="absolute left-0 top-0 bottom-0 flex">
          <div className="w-2 bg-green-600 opacity-90"></div>
          <div className="w-2 bg-yellow-500 opacity-90"></div>
          <div className="w-2 bg-red-600 opacity-90"></div>
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* <!-- Logo --> */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 overflow-hidden rounded shadow-md">
              <div className="w-3 bg-blue-500"></div>
              <div className="w-3 bg-white"></div>
              <div className="w-3 bg-white"></div>
            </div>
            <span className="text-2xl font-bold text-white tracking-wide">Mon Blog</span>
          </div>

          {/* <!-- Texte central --> */}
          <div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Partagez vos<br />
              <span className="text-red-400">idées</span> avec<br />
              le monde
            </h2>
            <p className="text-blue-100 text-lg leading-relaxed">
              Créez, publiez et partagez vos articles avec vos amis en toute simplicité.
            </p>
          </div>

          {/* <!-- Stats --> */}
          <div className="flex gap-8">
            <div>
              <p className="text-2xl font-bold text-white">500+</p>
              <p className="text-blue-200 text-sm">Articles publiés</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">120+</p>
              <p className="text-blue-200 text-sm">Auteurs actifs</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">2k+</p>
              <p className="text-blue-200 text-sm">Lecteurs</p>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Panneau droit — formulaire --> */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-md">
          {/* <!-- Header mobile --> */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="flex h-8 overflow-hidden rounded shadow">
              <div className="w-2.5 bg-blue-600"></div>
              <div className="w-2.5 bg-white border-y border-gray-200"></div>
              <div className="w-2.5 bg-white"></div>
            </div>
            <span className="text-xl font-bold text-blue-900">Mon Blog</span>
          </div>

          {/* <!-- Titre --> */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">
              Bon retour !
            </h1>
            <p className="text-gray-500 text-sm">
              Connectez-vous pour accéder à votre espace personnel
            </p>
          </div>

          {
            error != "" &&
            <div className="mb-5 p-4 bg-red-50 border-l-4 border-red-600 rounded-lg flex items-start gap-3">
              <i className="ri-error-warning-line text-lg text-red-600 mt-0.5"></i>
              <p className="text-sm text-red-800">{error}</p>
            </div>
          }



          {/* <!-- Formulaire --> */}
          <form onSubmit={handleSubmit} data-readdy-form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-1.5">
                Nom d'utilisateur :
              </label>
              <div className="relative">
                <i className="ri-user-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base"></i>
                <input
                  type="text"
                  name="username"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value) }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm bg-gray-50 focus:bg-white"
                  placeholder="votre_nom_utilisateur"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-1.5">
                Mot de passe
              </label>
              <div className="relative">
                <i className="ri-lock-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base"></i>
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value) }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm bg-gray-50 focus:bg-white"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              disabled = {loading}
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-lg mt-2"
            >
              {!loading
                ? <>
                    <UserKey />
                    Se connecter
                  </>
                : <>
                  <Loader className="animate-spin duration-300" />
                  Chargement...
                </>}
            </button>
          </form>

          {/* <!-- Séparateur --> */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs text-gray-400 font-medium">OU</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* <!-- Toggle login/register --> */}
          <button className="w-full py-3 border-2 border-blue-900 text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all whitespace-nowrap cursor-pointer text-sm">
            Pas encore de compte ? S'inscrire
          </button>

          {/* <!-- Comptes de test --> */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-information-line text-blue-600 text-sm"></i>
              </div>
              <p className="text-xs font-bold text-blue-900">Comptes de démonstration</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-blue-700 font-mono bg-white px-2 py-1 rounded border border-blue-100">marie_dubois / password123</p>
              <p className="text-xs text-blue-700 font-mono bg-white px-2 py-1 rounded border border-blue-100">jean_martin / password123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
