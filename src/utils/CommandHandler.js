class CommandHandler {
  constructor() {
    this.commands = {
      help: this.help.bind(this),
      about: this.about.bind(this),
      skills: this.skills.bind(this),
      experience: this.experience.bind(this),
      projects: this.projects.bind(this),
      education: this.education.bind(this),
      certifications: this.certifications.bind(this),
      contact: this.contact.bind(this),
      resume: this.resume.bind(this),
      clear: this.clear.bind(this),
      'sudo hire': this.sudoHire.bind(this),
      gui: this.gui.bind(this),
      whoami: this.whoami.bind(this),
      ls: this.ls.bind(this),
      cat: this.cat.bind(this),
      neofetch: this.neofetch.bind(this),
      matrix: this.matrix.bind(this),
      hack: this.hack.bind(this),
      coffee: this.coffee.bind(this),
    }
  }

  getCommands() {
    return Object.keys(this.commands)
  }

  async execute(command) {
    const cmd = command.toLowerCase().trim()
    
    if (this.commands[cmd]) {
      return await this.commands[cmd]()
    }
    
    return {
      error: true,
      output: `Command not found: ${command}. Type "help" for available commands.`
    }
  }

  help() {
    return {
      multiline: true,
      className: 'info',
      output: `
<span style="color: #51cf66; font-weight: 700;">📚 Available Commands:</span>

<span style="color: #74c0fc;">Core Commands:</span>
  help            - Show this help message
  about           - Learn about me
  skills          - View my technical skills
  experience      - See my work experience
  projects        - Check out my projects
  education       - View my educational background
  certifications  - See my certifications
  contact         - Get my contact information
  resume          - Download my resume

<span style="color: #74c0fc;">System Commands:</span>
  clear           - Clear the terminal
  whoami          - Display current user
  ls              - List available sections
  neofetch        - Display system information
  
<span style="color: #74c0fc;">Fun Commands:</span>
  sudo hire       - 😉 Try it!
  matrix          - Enter the Matrix
  hack            - Initiate hacking sequence
  coffee          - Get some coffee
  gui             - Switch to GUI mode (coming soon)

<span style="color: #ffd43b;">💡 Tips:</span>
  • Use ↑/↓ arrow keys to navigate command history
  • Press Tab for command autocomplete
  • Try "cat [section]" to view specific content
`
    }
  }

  about() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">👨‍💻 About Mahaz Asif</span>

Hi! I'm <span style="color: #00ff41; font-weight: 700;">Mahaz Asif</span>, a passionate <span style="color: #74c0fc;">Full Stack Developer</span> with expertise in 
building scalable web applications and AI-powered solutions.

<span style="color: #ffd43b;">🎯 What I Do:</span>
I specialize in modern web technologies including Node.js, React, Next.js, and 
have hands-on experience with machine learning and data science. Currently working at 
<span style="color: #00ff41;">Onwave Group</span>, I focus on maintaining large-scale CRM platforms and modernizing 
legacy systems.

<span style="color: #ffd43b;">🚀 My Journey:</span>
My tech journey has taken me from machine learning internships to full-stack 
development roles, where I've contributed to various projects ranging from 
cybersecurity tools to AI-powered chatbots and workflow automation systems.

<span style="color: #ffd43b;">💼 Current Focus:</span>
• Building scalable backend systems with Node.js and ColdFusion
• Developing modern frontend applications with React and Next.js
• Implementing workflow automation with n8n and cloud services
• Migrating legacy systems to modern tech stacks

<span style="color: #74c0fc;">📍 Location:</span> Pakistan
<span style="color: #74c0fc;">💼 Current Role:</span> Full Stack Developer at Onwave Group
<span style="color: #74c0fc;">🎓 Education:</span> Bachelor in Computer Science from Bahria University
<span style="color: #74c0fc;">🌟 Passion:</span> Building innovative solutions that make a difference
`
    }
  }

  skills() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">🛠️ Technical Skills</span>

<span style="color: #00ff41; font-weight: 700;">💻 Languages:</span>
  ▸ JavaScript    ▸ Python       ▸ ColdFusion
  ▸ HTML/CSS      ▸ SQL

<span style="color: #00ff41; font-weight: 700;">⚡ Frameworks & Libraries:</span>
  ▸ Node.js       ▸ React        ▸ Next.js       ▸ Flask
  ▸ pandas        ▸ NumPy        ▸ TensorFlow    ▸ Matplotlib
  ▸ Scikit-Learn  ▸ Express.js

<span style="color: #00ff41; font-weight: 700;">🗄️ Databases & Cloud:</span>
  ▸ PostgreSQL    ▸ MySQL        ▸ MSSQL         ▸ MongoDB
  ▸ Firebase      ▸ AWS          ▸ Vercel

<span style="color: #00ff41; font-weight: 700;">🔧 Tools & Technologies:</span>
  ▸ Git           ▸ Docker       ▸ VS Code       ▸ Power BI
  ▸ n8n           ▸ GoHighLevel  ▸ Postman       ▸ REST APIs
  ▸ CI/CD         ▸ Zapier       ▸ Google Tag Manager

<span style="color: #00ff41; font-weight: 700;">🎨 Specializations:</span>
  ▸ Full Stack Development
  ▸ Backend API Development
  ▸ Workflow Automation
  ▸ Machine Learning & AI
  ▸ Database Design & Optimization
  ▸ Cloud Deployment & DevOps
`
    }
  }

  experience() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">💼 Work Experience</span>

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">🚀 Full Stack Developer</span>
<span style="color: #ffd43b;">Onwave Group</span> | Remote | <span style="color: #51cf66;">April 2025 – Present</span>

  ✓ Collaborated within a development team to maintain and enhance a large-scale 
    CRM platform serving multiple clients
  ✓ Developed and maintained backend modules in ColdFusion, optimizing data 
    processing, API integrations, and system reliability
  ✓ Built and deployed Node.js services for scheduled tasks, workflow automation, 
    and API integrations
  ✓ Led the gradual migration of legacy ColdFusion functionalities to Node.js
  ✓ Resolved bugs and implemented UI improvements to enhance system performance

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">💻 Associate Software Engineer</span>
<span style="color: #ffd43b;">ThreeUp Tech</span> | Islamabad | <span style="color: #51cf66;">October 2024 – April 2025</span>

  ✓ Developed and maintained backend APIs using Node.js (Express.js)
  ✓ Built and optimized server-side rendered applications with Next.js
  ✓ Designed and managed PostgreSQL schemas with efficient queries
  ✓ Automated workflows using n8n, Zapier, and GoHighLevel
  ✓ Integrated analytics tools like Google Ads and Google Tag Manager

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">🤖 Fellow Software Engineer</span>
<span style="color: #ffd43b;">Headstarters.ai</span> | Remote | <span style="color: #51cf66;">July 2024 – September 2024</span>

  ✓ Developed full-stack web applications integrating Python backends with React.js
  ✓ Applied NLP techniques for sentiment analysis and text classification
  ✓ Built and deployed AI-powered applications with optimized model inference
  ✓ Collaborated in AI hackathons contributing to innovative solutions

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">🧠 Machine Learning Intern</span>
<span style="color: #ffd43b;">HA Technologies</span> | Islamabad | <span style="color: #51cf66;">August 2023 – November 2023</span>

  ✓ Performed data preprocessing and feature engineering using Pandas and NumPy
  ✓ Developed and trained predictive models using TensorFlow and Scikit-learn
  ✓ Optimized model deployment pipelines for production environments
  ✓ Utilized Git for version control and participated in code reviews
`
    }
  }

  projects() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">🚀 Featured Projects</span>

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">1. 🤖 Sharke.ai MVP – Workflow Automation System</span>
<span style="color: #ffd43b;">Tech Stack:</span> n8n, Redis, Claude API, Xano
<span style="color: #51cf66;">Duration:</span> March 2025 – May 2025

  ✓ Built production-ready n8n workflows for an AI-native grant platform
  ✓ Achieved 85%+ cache hit rate with multi-layer intelligent caching
  ✓ Reduced Claude API costs by 60% through optimization techniques
  ✓ Integrated workflows with Xano and Retool for dynamic data sync

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">2. 🛡️ Malware Threat Haunting</span>
<span style="color: #ffd43b;">Tech Stack:</span> Python, Flask, Machine Learning, Malware Analysis
<span style="color: #51cf66;">Duration:</span> December 2023 – April 2024

  ✓ Designed dual-pronged cybersecurity strategy
  ✓ Leveraged Python and ML to detect and classify known malware
  ✓ Implemented Yara rules to defend against zero-day threats
  ✓ Used Flask for front-end interface to monitor threats

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">3. 🍱 Pantry Tracker Web Application</span>
<span style="color: #ffd43b;">Tech Stack:</span> Next.js, React, Firebase, Material UI, Vercel
<span style="color: #51cf66;">Duration:</span> July 2024 – August 2024

  ✓ Developed responsive pantry management app with Material UI
  ✓ Implemented Firebase backend for real-time data synchronization
  ✓ Utilized GPT Vision API for intelligent image classification
  ✓ Added search and filter features with CI/CD deployment to Vercel

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">4. 💬 Intelligent Chatbot Web Application</span>
<span style="color: #ffd43b;">Tech Stack:</span> Python, OpenAI, AWS EC2, React
<span style="color: #51cf66;">Duration:</span> August 2024 – September 2024

  ✓ Enhanced chatbot functionality by integrating OpenAI's model
  ✓ Deployed on AWS EC2 servers for scalability
  ✓ Implemented response generation using LLMs via AWS Bedrock API
  ✓ Integrated multi-language support and user authentication

<span style="color: #ffd43b;">💡 Want to see more? Check out my GitHub!</span>
`
    }
  }

  education() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">🎓 Education</span>

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">🎓 Bachelor in Computer Science</span>
<span style="color: #ffd43b;">Bahria University</span>, Islamabad, Pakistan
<span style="color: #51cf66;">August 2020 – August 2024</span>

  • Comprehensive study of computer science fundamentals
  • Focus on software engineering, algorithms, and data structures
  • Hands-on experience with modern development practices

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">📚 Higher Secondary School</span>
<span style="color: #ffd43b;">Govt. Model Science College</span>, Muzaffarabad, AJK
<span style="color: #51cf66;">July 2018 – July 2020</span>

<span style="color: #00ff41; font-weight: 700;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span style="color: #74c0fc; font-weight: 700; font-size: 16px;">📖 Secondary School</span>
<span style="color: #ffd43b;">Fauji Foundation Model School</span>, Muzaffarabad, AJK
<span style="color: #51cf66;">March 2016 – March 2018</span>
`
    }
  }

  certifications() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">🏆 Certifications</span>

<span style="color: #74c0fc;">✓</span> <span style="color: #00ff41; font-weight: 700;">Python for Data Science, AI & Development</span>
  Coursera | <span style="color: #ffd43b;">May 2023</span>

<span style="color: #74c0fc;">✓</span> <span style="color: #00ff41; font-weight: 700;">AWS Cloud Developing</span>
  AWS Academy | <span style="color: #ffd43b;">September 2023</span>

<span style="color: #74c0fc;">✓</span> <span style="color: #00ff41; font-weight: 700;">AWS Cloud Architecting</span>
  AWS Academy | <span style="color: #ffd43b;">December 2023</span>

<span style="color: #74c0fc;">✓</span> <span style="color: #00ff41; font-weight: 700;">Software Engineer</span>
  HackerRank | <span style="color: #ffd43b;">July 2024</span>

<span style="color: #51cf66;">🌟 Continuously learning and expanding my skill set!</span>
`
    }
  }

  contact() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">📬 Contact Information</span>

<span style="color: #74c0fc; font-weight: 700;">📧 Email:</span>
  <a href="mailto:rajasunny9299@gmail.com" style="color: #00d9ff;">rajasunny9299@gmail.com</a>

<span style="color: #74c0fc; font-weight: 700;">📱 Phone:</span>
  <a href="tel:+923455321965" style="color: #00d9ff;">+92 345 5321965</a>

<span style="color: #74c0fc; font-weight: 700;">💼 LinkedIn:</span>
  <a href="https://linkedin.com/in/mahaz-asif" target="_blank" style="color: #00d9ff;">linkedin.com/in/mahaz-asif</a>

<span style="color: #74c0fc; font-weight: 700;">🐙 GitHub:</span>
  <a href="https://github.com/mahazasif" target="_blank" style="color: #00d9ff;">github.com/mahazasif</a>

<span style="color: #ffd43b;">💡 Feel free to reach out for collaborations, opportunities, or just to chat about tech!</span>

<span style="color: #51cf66;">🚀 Available for:</span>
  • Full-time positions
  • Freelance projects
  • Technical consultations
  • Open source collaborations
`
    }
  }

  resume() {
    return {
      multiline: true,
      output: `
<span style="color: #51cf66; font-weight: 700; font-size: 18px;">📄 Resume</span>

<span style="color: #ffd43b;">To download my full resume, please contact me at:</span>
<a href="mailto:rajasunny9299@gmail.com" style="color: #00d9ff; font-weight: 700;">rajasunny9299@gmail.com</a>

<span style="color: #74c0fc;">Or view all my information using these commands:</span>
  • about          • skills         • experience
  • projects       • education      • certifications

<span style="color: #51cf66;">💼 Quick Summary:</span>
  Full Stack Developer with 1+ years of experience in building scalable
  web applications, workflow automation, and AI-powered solutions.
  
  Proficient in: JavaScript, Python, Node.js, React, Next.js, AWS
`
    }
  }

  clear() {
    return { type: 'clear' }
  }

  sudoHire() {
    return {
      multiline: true,
      className: 'success',
      output: `
<span style="color: #51cf66; font-weight: 700;">
╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║   🎉 PERMISSION GRANTED! 🎉                                      ║
║                                                                   ║
║   Congratulations! You've discovered the secret command.          ║
║                                                                   ║
║   I'm actively seeking new opportunities and would love           ║
║   to bring my skills to your team!                                ║
║                                                                   ║
║   Let's build something amazing together! 🚀                      ║
║                                                                   ║
║   📧 Contact: rajasunny9299@gmail.com                            ║
║   💼 LinkedIn: linkedin.com/in/mahaz-asif                        ║
║                                                                   ║
║   ⚡ Available for immediate start!                               ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
</span>
`
    }
  }

  whoami() {
    return {
      output: 'mahaz-asif - Full Stack Developer & AI Enthusiast'
    }
  }

  ls() {
    return {
      multiline: true,
      className: 'info',
      output: `
<span style="color: #74c0fc;">Available sections:</span>
  about/          skills/         experience/     projects/
  education/      certifications/ contact/        resume/
`
    }
  }

  cat(section) {
    const sections = {
      about: this.about,
      skills: this.skills,
      experience: this.experience,
      projects: this.projects,
      education: this.education,
      certifications: this.certifications,
      contact: this.contact,
      resume: this.resume
    }

    if (sections[section]) {
      return sections[section]()
    }

    return {
      error: true,
      output: `cat: ${section}: No such file or directory`
    }
  }

  neofetch() {
    return {
      multiline: true,
      output: `
<span style="color: #00ff41; font-weight: 700;">
      ___           ___           ___           ___           ___     
     /\\__\\         /\\  \\         /\\__\\         /\\  \\         /\\__\\    
    /::|  |       /::\\  \\       /:/  /        /::\\  \\       /::|  |   
   /:|:|  |      /:/\\:\\  \\     /:/__/        /:/\\:\\  \\     /:|:|  |   
  /:/|:|__|__   /::\\~\\:\\  \\   /::\\  \\       /::\\~\\:\\  \\   /:/|:|  |__ 
 /:/ |::::\\__\\ /:/\\:\\ \\:\\__\\ /:/\\:\\  \\     /:/\\:\\ \\:\\__\\ /:/ |:| /\\__\\
 \\/__/~~/:/  / \\/__\\:\\/:/  / \\/__\\:\\  \\    \\/__\\:\\/:/  / \\/__|:|/:/  /
       /:/  /       \\::/  /       \\:\\  \\        \\::/  /      |:/:/  / 
      /:/  /        /:/  /         \\:\\  \\       /:/  /       |::/  /  
     /:/  /        /:/  /           \\:\\__\\     /:/  /        /:/  /   
     \\/__/         \\/__/             \\/__/     \\/__/         \\/__/    
</span>

<span style="color: #74c0fc;">mahaz</span>@<span style="color: #74c0fc;">portfolio</span>
<span style="color: #00ff41;">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>
<span style="color: #ffd43b;">OS:</span> MAHAZ OS v1.0
<span style="color: #ffd43b;">Host:</span> Terminal Portfolio
<span style="color: #ffd43b;">Kernel:</span> Node.js + React
<span style="color: #ffd43b;">Uptime:</span> 1+ years in tech
<span style="color: #ffd43b;">Shell:</span> bash 5.0
<span style="color: #ffd43b;">Resolution:</span> Full Stack Developer
<span style="color: #ffd43b;">DE:</span> VS Code
<span style="color: #ffd43b;">Theme:</span> Matrix Green
<span style="color: #ffd43b;">Icons:</span> React Icons
<span style="color: #ffd43b;">Terminal:</span> Custom Terminal Emulator
<span style="color: #ffd43b;">CPU:</span> JavaScript Engine
<span style="color: #ffd43b;">GPU:</span> Framer Motion
<span style="color: #ffd43b;">Memory:</span> Unlimited Creativity
`
    }
  }

  matrix() {
    return {
      multiline: true,
      className: 'success',
      output: `
<span style="color: #00ff41; animation: glow 1s ease-in-out infinite;">
Wake up, Neo...
The Matrix has you...
Follow the white rabbit.

Knock, knock, Neo.

01001101 01100001 01101000 01100001 01111010
</span>

<span style="color: #74c0fc;">Decoding...</span>
<span style="color: #51cf66;">Message: "Mahaz"</span>

<span style="color: #ffd43b;">🐰 The rabbit hole goes deeper. Try other commands!</span>
`
    }
  }

  hack() {
    return {
      multiline: true,
      className: 'success',
      output: `
<span style="color: #00ff41;">
[*] Initializing hacking sequence...
[*] Connecting to mainframe...
[*] Bypassing firewall...
[*] Accessing database...
[*] Downloading files...
</span>

<span style="color: #51cf66;">
████████████████████████████████ 100%

[✓] Hack successful!
[✓] Files downloaded: portfolio_data.json
[✓] Contents: 
    - Name: Mahaz Asif
    - Skills: JavaScript, Python, Node.js, React, AWS
    - Status: Available for hire
    - Awesomeness: Over 9000!
</span>

<span style="color: #ffd43b;">😎 Just kidding! But I am available for real opportunities!</span>
`
    }
  }

  coffee() {
    return {
      multiline: true,
      output: `
<span style="color: #ffd43b;">
                    (
                     )
                    (
              /\\_/\\  )
             ( ^.^ ) /
              \\   /
             ( | | )
            (__d b__)
</span>

<span style="color: #74c0fc;">☕ Here's your coffee!</span>

<span style="color: #51cf66;">
"Code is like humor. When you have to explain it, it's bad."
                                        - Cory House
</span>

<span style="color: #ffd43b;">💡 Fun fact: I run on coffee and code!</span>
`
    }
  }

  gui() {
    return {
      className: 'info',
      output: `
<span style="color: #74c0fc;">🎨 GUI Mode Coming Soon!</span>

This feature is under development. For now, enjoy the terminal experience!

<span style="color: #ffd43b;">Planned features:</span>
  • Interactive visual portfolio
  • Project showcases with images
  • Animated skill charts
  • Timeline visualization
  • Contact form

<span style="color: #51cf66;">Stay tuned! 🚀</span>
`
    }
  }
}

export default CommandHandler
