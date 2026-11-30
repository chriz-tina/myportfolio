import {
  ArrowUpRight,
  Download,
  Mail,
  Code2
} from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-8 md:px-20 py-6 border-b border-gray-100">

    <h1 className="text-lg md:text-2xl font-bold tracking-tight whitespace-nowrap">
  Christina Claris Siby<span className="text-blue-600">.</span>
</h1>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#skills" className="hover:text-blue-600">Skills</a>
          <a href="#projects" className="hover:text-blue-600">Projects</a>
          <a href="#experience" className="hover:text-blue-600"> Experience</a>

          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-full text-sm hover:bg-blue-600 transition"
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>

      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-[80vh] flex flex-col justify-center px-8 md:px-20 py-20"
      >

        <div className="max-w-4xl">

          <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-600 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Computer Science & Engineering Student
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
          Hi, I'm <span className="text-blue-600">Christina Claris Siby.</span>
            <br />
          Turning Data into Insights
<br />
& Ideas into Solutions.
          </h1>

          <p className="mt-8 text-lg md:text-xl text-gray-500 leading-relaxed max-w-2xl">
  I am a Computer Science and Engineering student with a
  foundation in software development and a growing focus
  on data analytics. I enjoy exploring data, identifying
  meaningful patterns, solving problems, and building
  technology-driven solutions. With hands-on project and
  internship experience, I am eager to contribute, learn,
  and grow in the evolving IT industry.
</p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#projects"
              className="flex items-center gap-2 bg-blue-600 text-white px-7 py-4 rounded-full font-medium hover:bg-blue-700 transition"
            >
              View My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 border border-gray-300 px-7 py-4 rounded-full font-medium hover:bg-gray-100 transition"
            >
              Download Resume <Download size={18} />
            </a>

          </div>

          
<div className="flex items-center gap-6 mt-12 text-gray-500">

  <a
    href="https://github.com/chriz-tina"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="hover:text-blue-600"
  >
    <Code2 size={23} />
  </a>

  <a
    href="https://www.linkedin.com/in/christina-claris-siby-5a9208340/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="hover:text-blue-600"
  >
    <span className="font-bold text-xl">in</span>
  </a>

  <a
    href="mailto:christinaclaris64@gmail.com"
    aria-label="Email"
    className="hover:text-blue-600"
  >
    <Mail size={23} />
  </a>

</div>
</div>
</section>


      {/* About Section */}
      <section
        id="about"
        className="px-8 md:px-20 py-24 bg-gray-50"
      >
        <div className="max-w-6xl mx-auto">

          <p className="text-blue-600 font-semibold mb-3">
            ABOUT ME
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            A little about me.
          </h2>

          <div className="grid md:grid-cols-2 gap-12">

            {/* Introduction */}
            <div>
              <p className="text-gray-600 text-lg leading-relaxed">
                I'm Christina Claris Siby, a Computer Science
                and Engineering graduate-in-progress with an
                interest in technology, problem-solving, and
                data-driven decision-making.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed mt-5">
                My experience in full-stack development has
                helped me understand how software applications
                are designed and developed. I'm now particularly
                interested in data analytics and exploring how
                data can be transformed into meaningful insights.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed mt-5">
                I'm eager to explore opportunities across the IT
                industry, continuously strengthen my technical
                skills, and contribute to impactful projects.
              </p>
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div className="bg-white p-7 rounded-2xl border border-gray-100">
                <h3 className="text-blue-600 font-semibold mb-3">
                  Education
                </h3>

                <p className="font-bold text-gray-900">
                  B.Tech in Computer Science
                  and Engineering
                </p>

                <p className="text-gray-500 text-sm mt-3">
                  St. Joseph's College of Engineering
                  and Technology, Palai
                </p>
              </div>

              <div className="bg-white p-7 rounded-2xl border border-gray-100">
                <h3 className="text-blue-600 font-semibold mb-3">
                  Experience
                </h3>

                <p className="font-bold text-gray-900">
                  MERN Stack Intern
                </p>

                <p className="text-gray-500 text-sm mt-3">
                  Nest Digital
                </p>

                <p className="text-gray-400 text-sm mt-2">
                  May – June 2025
                </p>
              </div>

              <div className="bg-white p-7 rounded-2xl border border-gray-100 sm:col-span-2">
                <h3 className="text-blue-600 font-semibold mb-3">
                  Career Interests
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  Data Analytics · Software Development ·
                  Problem Solving · Emerging Technologies
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="px-8 md:px-20 py-24 bg-white"
      >
        <div className="max-w-6xl mx-auto">

          <p className="text-blue-600 font-semibold mb-3">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Technical Skills.
          </h2>

          <p className="text-gray-500 text-lg max-w-2xl mb-12">
            A growing technical skill set combining data
            analytics, programming, and software development
            to build practical technology-driven solutions.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">

            {/* Data Analytics */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:border-blue-300 transition">
              <h3 className="text-xl font-bold mb-5">
                Data Analytics
              </h3>

              <div className="flex flex-wrap gap-3">
                {["Python", "SQL", "Microsoft Excel"].map((skill) => (
                  <span key={skill} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>

              <p className="text-gray-500 text-sm mt-5">
                Career focus: Data analysis and extracting
                meaningful insights.
              </p>
            </div>

            {/* Programming */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:border-blue-300 transition">
              <h3 className="text-xl font-bold mb-5">
                Programming Languages
              </h3>

              <div className="flex flex-wrap gap-3">
                {["Python", "Java", "JavaScript"].map((skill) => (
                  <span key={skill} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Web Development */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:border-blue-300 transition">
              <h3 className="text-xl font-bold mb-5">
                Web Development
              </h3>

              <div className="flex flex-wrap gap-3">
                {["HTML", "CSS", "React.js", "Node.js", "Express.js"].map((skill) => (
                  <span key={skill} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Database */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:border-blue-300 transition">
              <h3 className="text-xl font-bold mb-5">
                Database Management
              </h3>

              <div className="flex flex-wrap gap-3">
                {["MongoDB", "SQL"].map((skill) => (
                  <span key={skill} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="px-8 md:px-20 py-24 bg-gray-50"
      >
        <div className="max-w-6xl mx-auto">

          <p className="text-blue-600 font-semibold mb-3">
            MY WORK
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Featured Projects.
          </h2>

          <p className="text-gray-500 text-lg max-w-2xl mb-12">
            A selection of projects where I've applied my
            technical knowledge to develop practical solutions
            and explore real-world problems.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Project 1 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
              <p className="text-sm text-blue-600 font-semibold mb-3">
                01 / ALERT MANAGEMENT
              </p>

              <h3 className="text-2xl font-bold mb-4">
                Micro-Alert
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                A hyperlocal disaster alert platform designed
                to share location-based emergency updates.
                It includes geo-tagged media, risk-level
                classifications, targeted alerts, and
                information about nearby shelters and essential
                services.
              </p>

              <div className="flex flex-wrap gap-2">
                {["React Native", "Node.js", "MongoDB", "Gemini API"].map((tech) => (
                  <span key={tech} className="bg-blue-50 text-blue-700 px-3 py-2 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
              <p className="text-sm text-blue-600 font-semibold mb-3">
                02 / FOOD & NUTRITION
              </p>

              <h3 className="text-2xl font-bold mb-4">
                NutriShe
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                A web application that helps users discover
                recipes based on leftover ingredients.
                It combines recipe suggestions with nutritional
                information to encourage smarter food choices
                and reduce food waste.
              </p>

              <div className="flex flex-wrap gap-2">
                {["React", "Node.js", "Express.js", "MongoDB"].map((tech) => (
                  <span key={tech} className="bg-blue-50 text-blue-700 px-3 py-2 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
              <p className="text-sm text-blue-600 font-semibold mb-3">
                03 / PET ADOPTION
              </p>

              <h3 className="text-2xl font-bold mb-4">
                Pawfect Match
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                A pet adoption platform developed to connect
                potential adopters with pets looking for homes.
                It provides a platform to explore available pets
                and support the adoption process.
              </p>

              <div className="flex flex-wrap gap-2">
                {["React", "Node.js", "Express.js", "MongoDB"].map((tech) => (
                  <span key={tech} className="bg-blue-50 text-blue-700 px-3 py-2 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition">
              <p className="text-sm text-blue-600 font-semibold mb-3">
                04 / AGRITECH
              </p>

              <h3 className="text-2xl font-bold mb-4">
                AgroGuide
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                An AgriTech platform concept designed to support
                farmers through marketplace features, farmer
                profiles, product recommendations, weather and
                price trends, and access to nearby farming
                communities.
              </p>

              <div className="flex flex-wrap gap-2">
                {["React", "Node.js", "MongoDB", "AI-assisted development"].map((tech) => (
                  <span key={tech} className="bg-blue-50 text-blue-700 px-3 py-2 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Experience and Education Section */}
      <section
        id="experience"
        className="px-8 md:px-20 py-24 bg-white"
      >
        <div className="max-w-6xl mx-auto">

          <p className="text-blue-600 font-semibold mb-3">
            MY JOURNEY
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Experience & Education.
          </h2>

          <div className="grid md:grid-cols-2 gap-12">

            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold mb-8">
                Experience
              </h3>

              <div className="border-l-2 border-blue-200 pl-6 relative">

                <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-1"></div>

                <p className="text-blue-600 font-semibold text-sm">
                  MAY 2025 – JUNE 2025
                </p>

                <h4 className="text-xl font-bold mt-3">
                  MERN Stack Intern
                </h4>

                <p className="text-gray-500 mt-1">
                  Nest Digital, Kerala
                </p>

                <p className="text-gray-600 leading-relaxed mt-5">
                  Gained hands-on experience in full-stack
                  web development using MongoDB, Express.js,
                  React.js, and Node.js. Worked on responsive
                  frontend development, backend API integration,
                  debugging, and collaborative development.
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {["MongoDB", "Express.js", "React.js", "Node.js"].map((skill) => (
                    <span key={skill} className="bg-blue-50 text-blue-700 px-3 py-2 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold mb-8">
                Education
              </h3>

              <div className="border-l-2 border-blue-200 pl-6 relative">

                <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-1"></div>

                <p className="text-blue-600 font-semibold text-sm">
                  2023 – PRESENT
                </p>

                <h4 className="text-xl font-bold mt-3">
                  B.Tech – Computer Science and Engineering
                </h4>

                <p className="text-gray-500 mt-2">
                  St. Joseph's College of Engineering
                  and Technology, Palai
                </p>

              </div>

              <div className="border-l-2 border-blue-200 pl-6 relative mt-10">

                <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-1"></div>

                <p className="text-blue-600 font-semibold text-sm">
                  2021 – 2023
                </p>

                <h4 className="text-xl font-bold mt-3">
                  Higher Secondary Education
                </h4>

                <p className="text-gray-500 mt-2">
                  St.Mary's Higher Secondary School,Palai
                </p>

              </div>

            </div>

          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-blue-600 font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Let's Connect
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-10">
            I'm always open to discussing opportunities, projects, and new ideas.
            Feel free to reach out!
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=christinaclaris64@gmail.com"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-4 rounded-full font-medium hover:bg-blue-700 transition"
          >
            <Mail size={20} />
            Send Me an Email
          </a>

          <div className="flex justify-center gap-6 mt-10">

            <a
              href="https://github.com/chriz-tina"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 font-medium transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/christina-claris-siby-5a9208340/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 font-medium transition"
            >
              LinkedIn
            </a>

          </div>

        </div>
      </section>


{/* Footer */}
<footer className="bg-white border-t border-gray-200 py-6 px-6">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
    <p className="text-gray-600 text-sm">
      © {new Date().getFullYear()} Christina Claris Siby. All rights reserved.
    </p>

    <a
      href="#home"
      className="text-blue-600 text-sm font-medium hover:text-blue-800 transition"
    >
      Back to Top ↑
    </a>
  </div>
</footer>






    </div>
  );
}

export default App;
