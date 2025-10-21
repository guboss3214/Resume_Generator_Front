import FormQuestions from '../components/FormQuestions'

const ResumeGen = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center py-10 px-4 font-sans selection:bg-blue-200 dark:selection:bg-blue-800">
      <div className="w-full max-w-4xl text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white mb-3">
          Створення резюме
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Заповніть поля нижче, щоб згенерувати ваше професійне резюме.
        </p>
      </div>

      <div className="w-full max-w-4xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-xl p-8 md:p-12">
        <FormQuestions />
      </div>
    </div>
  )
}

export default ResumeGen
