import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-sans antialiased">

      {/* HERO SECTION - Modern Academic Header */}
      <section className="relative bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium text-blue-200">PEER-REVIEWED JOURNAL</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white tracking-tight mb-6 leading-tight">
              Journal of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">Social Philosophy</span>
            </h1>

            <div className="pl-6 border-l-4 border-blue-400">
              <p className="text-xl text-blue-100 mb-4 font-light">
                Edited By: <span className="font-semibold text-white">Carol C. Gould</span>
              </p>
              <p className="text-lg text-blue-200/80 italic">
                Exploring the philosophy and ethics of contemporary social life
              </p>
            </div>

            {/* Journal Metrics - Modern Card Style */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10">
              {[
                { label: "Impact Factor", value: "2.8", desc: "2023" },
                { label: "Online ISSN", value: "1467-9833", desc: "Digital" },
                { label: "Print ISSN", value: "0047-2786", desc: "Print" },
                { label: "Frequency", value: "Quarterly", desc: "4 issues/year" },
              ].map((metric) => (
                <div key={metric.label} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className="text-sm text-blue-200/70 mb-1">{metric.label}</div>
                  <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                  <div className="text-xs text-blue-200/50">{metric.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative Academic Elements */}
        <div className="absolute right-8 top-8 opacity-10">
          <div className="text-8xl font-serif">{"{"}</div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-6xl mx-auto -mt-12 px-4">
        <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/50 border border-gray-100 overflow-hidden backdrop-blur-sm">

          {/* JOURNAL DESCRIPTION - Modern Abstract */}
          <section className="p-10 md:p-16 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-blue-50 to-transparent rounded-full opacity-50" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-1 bg-gradient-to-b from-blue-500 to-blue-300 rounded-full" />
                <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-slate-400">Journal Scope</h2>
              </div>

              <div className="prose prose-lg max-w-none font-serif text-slate-800 leading-relaxed">
                <p className="text-xl md:text-2xl leading-relaxed font-light relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-blue-300 before:via-blue-200 before:to-transparent">
                  <span className="text-5xl font-bold text-blue-600 float-left mr-4 mt-2 leading-none">T</span>
                  he <span className="font-semibold text-slate-900">Journal of Social Philosophy</span> is an international forum exploring
                  the philosophical foundations of social policies, laws, culture, and contemporary social life.
                  We publish cutting-edge research in social ontology, care ethics, cosmopolitan democracy,
                  human rights, and global justice.
                </p>

                <div className="mt-10 pt-8 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full" />
                      Research Focus
                    </h3>
                    <p className="text-slate-600">
                      Creative approaches to normative issues arising from globalization, political conflict,
                      and cultural diversity worldwide.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full" />
                      Methodological Diversity
                    </h3>
                    <p className="text-slate-600">
                      Interdisciplinary research combining philosophical analysis with social theory,
                      political science, and ethics.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="divide-y divide-gray-100/50 px-8 md:px-10">
            {/* KEYWORDS - Modern Tag Cloud */}
            <ModernSection title="Research Themes">
              <div className="flex flex-wrap gap-3">
                {"social philosophy,care ethics,global justice,human rights,cosmopolitan democracy,social ontology,political ethics,distributive justice,cultural pluralism,feminist philosophy,environmental ethics,digital ethics,racial justice,democratic theory,moral psychology"
                  .split(",")
                  .map((word, index) => (
                    <span
                      key={word}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 cursor-pointer
                        ${index % 3 === 0 ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200" :
                          index % 3 === 1 ? "bg-gradient-to-r from-slate-50 to-slate-100 text-slate-700 border border-slate-200" :
                            "bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 border border-gray-200"}`}
                    >
                      {word.trim()}
                    </span>
                  ))}
              </div>
            </ModernSection>

            {/* INDEXING - Modern Grid */}
            <ModernSection title="Abstracting & Indexing">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "Web of Science", category: "Social Sciences Citation Index", color: "from-blue-500 to-blue-600" },
                  { name: "Scopus", category: "Elsevier Abstracting", color: "from-orange-500 to-orange-600" },
                  { name: "Philosopher's Index", category: "Philosophy Database", color: "from-purple-500 to-purple-600" },
                  { name: "PhilPapers", category: "Philosophy Archive", color: "from-green-500 to-green-600" },
                  { name: "EBSCO", category: "Academic Search Premier", color: "from-red-500 to-red-600" },
                  { name: "JSTOR", category: "Digital Library", color: "from-slate-500 to-slate-600" },
                ].map((source) => (
                  <div key={source.name} className="group relative bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                    <div className={`absolute top-4 right-4 h-2 w-2 rounded-full bg-gradient-to-r ${source.color}`} />
                    <h3 className="font-bold text-slate-900 text-lg mb-2">{source.name}</h3>
                    <p className="text-slate-600 text-sm">{source.category}</p>
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${source.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  </div>
                ))}
              </div>
            </ModernSection>

            {/* EDITORIAL TEAM - Modern Cards */}
            <ModernSection title="Editorial Leadership">
              <div className="space-y-12">
                {/* Editor-in-Chief */}
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100">
                  <div className="flex flex-col md:flex-row md:items-center gap-8">
                    <div className="md:w-1/4">
                      <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        <span>👑</span>
                        <span>Editor-in-Chief</span>
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Carol C. Gould</h3>
                      <p className="text-slate-600 italic mb-3">Distinguished Professor of Philosophy, City University of New York</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <a href="mailto:jspeditor@gmail.com" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 transition-colors">
                          <span>📧</span>
                          <span>jspeditor@gmail.com</span>
                        </a>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-500">H-index: 42</span>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-500">Publications: 120+</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Editorial Staff Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-slate-50 rounded-xl p-6 hover:bg-white transition-all duration-300 border border-slate-100">
                    <h4 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-200">Managing Editors</h4>
                    <ul className="space-y-4">
                      {["Georgina Malone", "Lava Schadde"].map((editor) => (
                        <li key={editor} className="flex items-center space-x-3 group cursor-pointer">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-300 flex items-center justify-center text-white font-bold">
                            {editor.charAt(0)}
                          </div>
                          <span className="text-slate-700 group-hover:text-slate-900 transition-colors">{editor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-6 hover:bg-white transition-all duration-300 border border-slate-100">
                    <h4 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-200">Associate Editors</h4>
                    <ul className="space-y-4">
                      {["Emma Arvedon", "Jake Sweet"].map((editor) => (
                        <li key={editor} className="flex items-center space-x-3 group cursor-pointer">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-slate-400 to-slate-300 flex items-center justify-center text-white font-bold">
                            {editor.charAt(0)}
                          </div>
                          <span className="text-slate-700 group-hover:text-slate-900 transition-colors">{editor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Editorial Board - Enhanced */}
                <div className="bg-white rounded-xl p-8 border border-slate-200">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-xl font-bold text-slate-900">Editorial Board</h4>
                    <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                      {24} Distinguished Scholars
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: "Bernard Boxill", affiliation: "University of North Carolina", focus: "Political Philosophy" },
                      { name: "Eric Cavallero", affiliation: "Southern Connecticut State", focus: "Global Justice" },
                      { name: "Deen Chatterjee", affiliation: "University of Utah", focus: "Human Rights" },
                      { name: "John Christman", affiliation: "Penn State University", focus: "Democratic Theory" },
                      { name: "Rowan Cruft", affiliation: "University of Stirling", focus: "Moral Philosophy" },
                      { name: "Ann Cudd", affiliation: "University of Pittsburgh", focus: "Feminist Philosophy" },
                      { name: "Randall Curren", affiliation: "University of Rochester", focus: "Education Ethics" },
                      { name: "Omar Dahbour", affiliation: "CUNY Graduate Center", focus: "Political Ecology" },
                      { name: "Andreas Føllesdal", affiliation: "University of Oslo", focus: "International Law" },
                    ].map((member) => (
                      <div key={member.name} className="group p-4 rounded-lg hover:bg-blue-50 transition-all duration-300 border border-transparent hover:border-blue-200">
                        <h5 className="font-bold text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">
                          {member.name}
                        </h5>
                        <p className="text-sm text-slate-600 mb-2">{member.affiliation}</p>
                        <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                          {member.focus}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-8 py-3 text-blue-600 hover:text-blue-800 font-medium text-sm uppercase tracking-wider border border-dashed border-blue-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-300">
                    View Complete Editorial Board →
                  </button>
                </div>
              </div>
            </ModernSection>

            {/* JOURNAL METRICS */}
            <ModernSection title="Journal Metrics">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: "Acceptance Rate", value: "18%", change: "+2%" },
                  { label: "Submission to Decision", value: "12 weeks", change: "-1 week" },
                  { label: "CiteScore", value: "3.2", change: "+0.4" },
                  { label: "Downloads", value: "45K", change: "+12%" },
                ].map((metric) => (
                  <div key={metric.label} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-300">
                    <div className="text-sm text-slate-500 mb-2">{metric.label}</div>
                    <div className="text-3xl font-bold text-slate-900 mb-1">{metric.value}</div>
                    <div className={`text-sm font-medium ${metric.change.startsWith('+') ? 'text-green-600' : 'text-blue-600'}`}>
                      {metric.change} from 2022
                    </div>
                  </div>
                ))}
              </div>
            </ModernSection>
          </div>
        </div>
      </div>

      {/* MODERN FOOTER */}
      <footer className="mt-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-300 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">JSP</span>
                </div>
                <div>
                  <h3 className="text-white font-serif font-bold text-xl">Journal of Social Philosophy</h3>
                  <p className="text-slate-400 text-xs uppercase tracking-widest mt-1">ISSN: 1467-9833</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm">
                A leading forum for philosophical inquiry into social life, policy, and justice.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-2">
                {["Submit Paper", "Current Issue", "Archive", "Author Guidelines", "Reviewer Guidelines"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Published By</h4>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="text-white font-bold mb-2">Wiley Periodicals, LLC</div>
                <p className="text-slate-400 text-sm">
                  Part of the Wiley Online Library network, providing access to over 1,600 journals worldwide.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Journal of Social Philosophy. All rights reserved. |
              <a href="#" className="mx-2 hover:text-white transition-colors">Privacy Policy</a> |
              <a href="#" className="mx-2 hover:text-white transition-colors">Terms of Use</a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* Enhanced Section Component */
function ModernSection({ title, children }) {
  return (
    <section className="py-16">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-px flex-grow bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <h2 className="text-lg md:text-xl font-bold text-slate-900 whitespace-nowrap">
          {title}
        </h2>
        <div className="h-px flex-grow bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
      </div>
      <div className="leading-relaxed">
        {children}
      </div>
    </section>
  );
}