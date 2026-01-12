import { createSignal } from "solid-js";


export default function App() {
  const [form, setForm] = createSignal({
    name: "",
    program: "",
    gpa: "",
    interests: "",
    gender: "",
    ethnicity: "",
    sexualOrientation: "",
  });
  const [results, setResults] = createSignal("");
  const [loading, setLoading] = createSignal(false);

  const handleChange = (e) => {
    setForm({ ...form(), [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setResults("");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/scholarships`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ surveyData: form() }),
      });

      const data = await res.json();
      setResults(data.output);
    } catch (err) {
      setResults("❌ Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 flex items-center justify-center text-white p-6">
      <div class="w-full max-w-2xl bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-10 border border-blue-500/30">
        <h1 class="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Scholario.ca
        </h1>

        <div class="flex flex-col gap-5">
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-300">Your Name</label>
            <input
              name="name"
              placeholder="Enter your full name"
              value={form().name}
              onInput={handleChange}
              class="p-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-300">Program / Major</label>
            <input
              name="program"
              placeholder="e.g. Computer Science, Engineering"
              value={form().program}
              onInput={handleChange}
              class="p-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-300">GPA</label>
            <input
              name="gpa"
              placeholder="e.g. 3.7"
              value={form().gpa}
              onInput={handleChange}
              class="p-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-300">Gender (Optional)</label>
            <select
              name="gender"
              value={form().gender}
              onChange={handleChange}
              class="p-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Prefer not to say</option>
              <option value="Woman">Woman</option>
              <option value="Man">Man</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-300">Ethnicity (Optional)</label>
            <select
              name="ethnicity"
              value={form().ethnicity}
              onChange={handleChange}
              class="p-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Prefer not to say</option>
              <option value="Black">Black</option>
              <option value="Indigenous">Indigenous</option>
              <option value="East Asian">East Asian</option>
              <option value="South Asian">South Asian</option>
              <option value="Middle Eastern">Middle Eastern</option>
              <option value="Latino">Latino</option>
              <option value="White">White</option>
              <option value="Mixed">Mixed</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-300">
              Sexual Orientation (Optional)
            </label>
            <select
              name="sexualOrientation"
              value={form().sexualOrientation}
              onChange={handleChange}
              class="p-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Prefer not to say</option>
              <option value="Heterosexual">Heterosexual</option>
              <option value="Gay">Gay</option>
              <option value="Lesbian">Lesbian</option>
              <option value="Bisexual">Bisexual</option>
              <option value="Pansexual">Pansexual</option>
              <option value="Asexual">Asexual</option>
              <option value="Other">Other</option>
            </select>
          </div>


          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-300">
              Interests & Activities
            </label>
            <textarea
              name="interests"
              placeholder="Tell us about your academic or extracurricular interests..."
              value={form().interests}
              onInput={handleChange}
              rows="4"
              class="p-3 rounded-lg bg-slate-700/50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading()}
            class="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 transition-all p-3 rounded-lg font-semibold disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-blue-500/30 mt-2"
          >
            {loading() ? "Finding Scholarships..." : "Find My Matches"}
          </button>
        </div>

        {results() && (
          <div class="mt-8 bg-slate-900/60 p-5 rounded-lg border border-blue-500/30 whitespace-pre-wrap text-sm leading-relaxed shadow-inner">
            <h2 class="text-lg font-semibold text-blue-400 mb-3">
              Your Matches:
            </h2>
            {results()}
          </div>
        )}
      </div>
    </div>
  );
}
