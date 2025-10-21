import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 font-sans selection:bg-blue-200 dark:selection:bg-blue-800">
      <div className="w-full max-w-3xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 p-8 md:p-12 text-center">
        <div className="mb-6">
          <div className="inline-block p-4 bg-blue-100 dark:bg-blue-900/50 rounded-full">
            <svg
              className="w-12 h-12 text-blue-500 dark:text-blue-300"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white mb-4 leading-tight">
          Створіть своє ідеальне резюме
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-xl mx-auto">
          Швидко та легко створюйте професійне резюме, яке помітять роботодавці.
          Почніть зараз!
        </p>

        <Link
          to="/resume-gen"
          className="inline-flex items-center justify-center gap-2 text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-semibold rounded-lg text-lg px-8 py-4 text-center transition-transform transform hover:-translate-y-1 shadow-lg hover:shadow-blue-500/50"
        >
          <span>Створити моє резюме</span>
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </Link>
      </div>

      <footer className="absolute bottom-6 text-gray-500 dark:text-gray-400 text-sm">
        <p>Працює на основі сучасних технологій.</p>
      </footer>
    </div>
  )
}

export default HomePage
