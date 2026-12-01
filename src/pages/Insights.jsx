import { motion } from "framer-motion";

const linkClass = "text-blue-500 hover:underline font-normal";

const STORY_PAGES = [
  {
    id: 1,
    title: "Where It Started",
    content: (
      <>
        I studied Computer Science and Engineering at the{" "}
        <a
          href="https://mist.ac.bd/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Military Institute of Science and Technology (MIST)
        </a>{" "}
        in Dhaka. During my undergraduate thesis, my supervisor, Dr. Nusrat Sharmin,
        helped me turn a broad interest in machine learning into a question I could
        test: how can we choose good training settings when some classes have far
        fewer examples than others? I now work with her as a Research Assistant at
        MIST, where I apply computer vision to projects such as flood mapping and
        air quality estimation.
      </>
    ),
  },
  {
    id: 2,
    title: "The Research Side",
    content: (
      <>
        For my thesis, I compared six traditional hyperparameter optimization
        methods on an imbalanced white blood cell image dataset. I then used
        results from earlier training runs to help language models suggest new
        settings. I presented the benchmarking work at IEEE ICCIT 2025, where I also
        co-authored a paper comparing Sentence-BERT with keyword-based methods for
        job matching. In other projects, I have fine-tuned a small language model
        for biomedical question answering, used SHAP to explain crop
        recommendations, and studied how students use generative AI in their
        learning. Depending on the project, I work with tools such as PyTorch,
        TensorFlow, scikit-learn, OpenCV, Hugging Face, QLoRA, XGBoost, ChromaDB,
        and YOLO.
      </>
    ),
  },
  {
    id: 3,
    title: "The Development Phase",
    content: (
      <>
        I learned software development by building applications for problems I
        could see around me. I worked on a marketplace for agricultural products
        using React, Node.js, Express, and MongoDB, a Flutter app connecting MIST
        students and alumni, and a desktop management tool in JavaFX. I have also
        worked with PostgreSQL and built APIs with FastAPI and Flask. During my
        traineeship at JB Connect Ltd., I helped build a conversational AI app and
        set up automated testing and deployment with Docker and AWS. That
        experience changed what I pay attention to when I build a model. I also
        think about how someone will use it and how I will test the system around it.
      </>
    ),
  },
  {
    id: 4,
    title: "What Drives Me Now",
    content: (
      <>
        I want to understand how deep learning models behave when data are limited
      or when they encounter examples that differ from their training data. In
      healthcare, agriculture, and education, that means asking whose cases a
      model misses, how it reaches a decision, and when it should signal
      uncertainty. In January, I will start teaching Mathematics 1 and 2
      (Advanced Calculus) at ISU, as an adjunct lecturer.
      </>
    ),
  },
];
export const Insights = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto pt-32 pb-24 px-4 grid gap-10 lg:gap-16 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-start"
    >
      <figure className="md:sticky md:top-32 mx-auto w-full max-w-sm md:max-w-none">
        <div className="aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-stone-200 dark:ring-zinc-800">
          <img
            src="/farewell.jpeg"
            alt="Aunindya Prosad Saha in a black panjabi with a white scarf, standing in the MIST campus courtyard on graduation day"
            className="w-full h-full object-cover object-[50%_30%]"
          />
        </div>
        <figcaption className="mt-3 text-sm text-slate-500 dark:text-zinc-500">
          Farewell day at MIST, 2026.
        </figcaption>
      </figure>

      <div className="space-y-14">
        <header>
          <h1 className="sr-only">My Story</h1>
          <p className="text-slate-600 dark:text-zinc-400 text-lg font-light leading-relaxed max-w-prose">
            Beyond the code and the commits, here is where I am, where I am headed next, and how I got here.
          </p>
        </header>

        <div className="space-y-10">
          {STORY_PAGES.map((story) => (
            <section key={story.id} className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-zinc-100">
                <span className="text-blue-500 mr-3 tabular-nums">{story.id}</span>
                {story.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-zinc-400 leading-relaxed font-light max-w-prose">
                {story.content}
              </p>
            </section>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
