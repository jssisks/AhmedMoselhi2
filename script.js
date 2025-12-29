// 25 Network questions + 30 PDF questions = 55 MCQ
const questionsData = [
    // --- Network (1–25) ---
    {q: "A computer network is best defined as", a: ["A group of standalone computers", "Computers connected to share resources", "Computers using the same software", "Computers located in the same room"], c: 1},
    {q: "Which of the following is NOT a network resource?", a: ["Printer", "File server", "CPU", "Internet connection"], c: 2},
    {q: "LAN stands for", a: ["Large Area Network", "Local Area Network", "Logical Area Network", "Long Area Network"], c: 1},
    {q: "A MAN typically covers", a: ["A single building", "A campus", "A city or country", "A single room"], c: 2},
    {q: "Which device connects multiple computers within a LAN?", a: ["Modem", "Router", "Switch", "Firewall"], c: 2},
    {q: "A router is mainly used to", a: ["Amplify signals", "Connect different networks", "Store data", "Provide security"], c: 1},
    {q: "Which device operates at the Physical Layer of the OSI model?", a: ["Router", "Switch", "Hub", "Gateway"], c: 2},
    {q: "A modem is used to", a: ["Connect LANs", "Convert digital signals to analog and vice versa", "Filter network traffic", "Assign IP addresses"], c: 1},
    {q: "Which device provides wireless network access?", a: ["Switch", "Wireless Access Point", "Hub", "Bridge"], c: 1},
    {q: "Firewall is used to", a: ["Speed up the network", "Protect network from unauthorized access", "Store web pages", "Assign MAC addresses"], c: 1},
    {q: "How many layers are in the OSI model?", a: ["5", "6", "7", "8"], c: 2},
    {q: "The TCP/IP model has", a: ["3 layers", "4 layers", "5 layers", "7 layers"], c: 1},
    {q: "Which protocol is used for reliable data transmission?", a: ["UDP", "FTP", "TCP", "IP"], c: 2},
    {q: "IP stands for", a: ["Internet Process", "Internet Protocol", "Internal Program", "Information Packet"], c: 1},
    {q: "Which protocol is used to send emails?", a: ["HTTP", "SMTP", "FTP", "SNMP"], c: 1},
    {q: "The Internet is best described as", a: ["A single large network", "A collection of interconnected networks", "A LAN", "A WAN owned by one company"], c: 1},
    {q: "Which protocol is used to access web pages?", a: ["FTP", "SMTP", "HTTP", "POP3"], c: 2},
    {q: "A web browser is used to", a: ["Create websites", "View web pages", "Store files", "Control network traffic"], c: 1},
    {q: "DNS is used to", a: ["Encrypt data", "Translate domain names to IP addresses", "Send emails", "Block websites"], c: 1},
    {q: "An example of a domain name is", a: ["192.168.1.1", "www.google.com", "FTP", "HTTP"], c: 1},
    {q: "An IPv4 address consists of", a: ["16 bits", "32 bits", "64 bits", "128 bits"], c: 1},
    {q: "Which of the following is a private IP address?", a: ["8.8.8.8", "172.16.0.1", "1.1.1.1", "200.10.5.1"], c: 1},
    {q: "HTTPS provides", a: ["Faster browsing", "Secure communication", "Free internet", "File transfer"], c: 1},
    {q: "Malware is", a: ["Hardware failure", "Network protocol", "Malicious software", "Antivirus program"], c: 2},
    {q: "Which of the following is an example of malware?", a: ["Firewall", "Antivirus", "Virus", "Browse"], c: 2},

    // --- PDF MCQ (26–55) [file:2] ---

    {q: "Which of the following is a harmful program?", a: ["Freeware", "Virus", "Shareware", "Antivirus"], c: 1},
    {q: "The last step in the machine cycle is ……….", a: ["Fetch", "Execute", "Decode", "Store"], c: 3},
    {q: "The operation of duplicating a file in another location is called ……….", a: ["Scan", "Cut", "Paste", "Copy"], c: 3},
    {q: "A touchscreen device is an example of a(n) ............... device", a: ["Processing", "Input", "Storage", "Input/Output"], c: 3},
    {q: "A group of 8 bits is called", a: ["Hexadecimal", "Decimal", "Mega bit", "Byte"], c: 3},
    {q: "A Megabyte is equivalent to ............ bytes", a: ["8", "1", "1000", "1000000"], c: 3},
    {q: "……….. runs simplified versions of Windows programs", a: ["Win NT", "Win CE", "Win 2000", "Win 3.11"], c: 1},
    {q: "A peripheral device that produces a physical (hard) copy of the computer’s output is a ………….", a: ["Monitor", "Printer", "Scanner", "Touch-screen"], c: 1},
    {q: "A printer that has a print head that contacts the paper to produce a character is called ………….", a: ["Nonimpact printer", "Impact printer", "Multifunction printer", "Touch printer"], c: 1},
    {q: "A ........ printer combines the functions of a nonimpact printer, scanner, fax machine, and copier in one unit.", a: ["Impact", "Multifunction", "Nonimpact", "Touch"], c: 1},
    {q: "…….. operating systems have the ability to run more than one application program at a time.", a: ["Single-tasking", "Multitasking", "Extra", "Hyper"], c: 1},
    {q: "The OS uses ....... memory as an extension of RAM.", a: ["Secondary", "Virtual", "Primary", "Controllable"], c: 1},
    {q: "Most recently used data or program instructions are …………", a: ["Swapped out from the memory", "Swapped in to the memory", "Deleted", "None of them"], c: 1},
    {q: "An interface that uses graphics, icons, buttons, and menus to enter data and issue commands is called ……….", a: ["Command-line interface", "GUI", "Single interface", "Multi interface"], c: 1},
    {q: "………. is the first OS that used a graphical user interface (1984).", a: ["Linux", "Mac OS", "MS-DOS", "Windows XP"], c: 1},
    {q: "The extension of a web page is ……….", a: ["mdb", "doc", "html", "xls"], c: 2},
    {q: "………………… allow particular input or output devices to communicate with the rest of the computer system.", a: ["Language Translators", "Utilities", "Device Drivers", "Operating Systems"], c: 2},
    {q: "………………… convert the programming instructions written by programmers into the computer language.", a: ["Language Translators", "Utilities", "Device Drivers", "Operating Systems"], c: 0},
    {q: "In Windows OS, when you delete a file, the file is sent to ……………….", a: ["Recycle Bin", "Trash", "Deleted Item", "None of them"], c: 0},
    {q: "………. is a representation of a fact, figure, or idea (number, word, picture, or sound).", a: ["Data", "Information", "Computer", "None of them"], c: 0},
    {q: "………………… holds and allows communication between many of the electronic components of a system, such as the CPU and memory, and provides connectors for other peripherals.", a: ["Motherboard", "Fatherboard", "Bus", "None of them"], c: 0},
    {q: "……………… is a set of programs that perform basic functions such as managing programs and distributing memory.", a: ["Operating System", "Drivers", "System Utilities", "Translator"], c: 0},
    {q: "Which of the following is NOT an operating system?", a: ["MS Excel", "UNIX", "Windows", "Linux"], c: 0},
    {q: "………. is the first preemptive multitasking operating system.", a: ["UNIX", "MS-DOS", "Linux", "Windows 2000"], c: 0},
    {q: "Loading the operating system into a personal computer is called ………", a: ["Booting", "Interrupting", "Prompting", "Paging"], c: 0},
    {q: "……….. is the distance between each pixel on the screen measured in millimeters.", a: ["Dot pitch", "Screen size", "Resolution", "LCD"], c: 0},
    {q: "A ............ is a printer that uses a pen that moves over a large revolving sheet of paper.", a: ["Plotter", "Scanner", "Multifunction printer", "Touch printer"], c: 0},
    {q: "………. is the amount of time needed to execute an instruction.", a: ["Machine cycle", "CPU cycle", "Primary cycle", "Main cycle"], c: 0},
    {q: "Computer memory in which the user cannot write new information or instructions is ……………….", a: ["RAM", "ROM", "CMOS", "RAW"], c: 1},
    {q: "A hard disk is divided into tracks, which are further subdivided into ……….", a: ["Vectors", "Clusters", "Heads", "Sectors"], c: 3}
];


let currentQuestion = 0, score = 0, totalQuestions = 0, selectedQuestions = [], answered = false;

// باقي الكود نفسه بدون تغيير...
function playCorrectSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [800, 1000, 1200, 1000];
        notes.forEach((freq, i) => {
            setTimeout(() => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.3, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                osc.start(audioContext.currentTime);
                osc.stop(audioContext.currentTime + 0.2);
            }, i * 100);
        });
    } catch(e) {}
}

function playWrongSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.frequency.setValueAtTime(300, audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.4);
        gain.gain.setValueAtTime(0.2, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.5);
    } catch(e) {}
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('screen-active');
    });
    document.getElementById(screenId).classList.add('screen-active');
}

function showSetup() {
    showScreen('setup');
}

function updateCount() {
    const count = document.getElementById('questionCount').value;
    document.getElementById('selectedCount').textContent = count;
}

function startQuiz() {
    totalQuestions = parseInt(document.getElementById('questionCount').value);
    selectedQuestions = [];
    while (selectedQuestions.length < totalQuestions) {
        const randomIndex = Math.floor(Math.random() * questionsData.length);
        if (!selectedQuestions.includes(randomIndex)) {
            selectedQuestions.push(randomIndex);
        }
    }
    currentQuestion = 0;
    score = 0;
    showQuestion();
    showScreen('quiz');
}

function showQuestion() {
    answered = false;
    const qIndex = selectedQuestions[currentQuestion];
    const question = questionsData[qIndex];
    
    document.getElementById('questionNumber').textContent = currentQuestion + 1;
    document.getElementById('questionText').textContent = question.q;
    
    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = '';
    
    question.a.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.innerHTML = `<strong>${String.fromCharCode(65 + index)}.</strong> ${answer}`;
        btn.onclick = () => selectAnswer(index, question.c);
        answersContainer.appendChild(btn);
    });
    
    document.getElementById('feedback').classList.remove('show');
    document.getElementById('nextBtn').style.display = 'none';
    updateProgress();
}

function selectAnswer(selectedIndex, correctIndex) {
    if (answered) return;
    answered = true;
    
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach((btn, index) => {
        if (index === correctIndex) {
            btn.classList.add('correct');
            playCorrectSound();
        } else if (index === selectedIndex && index !== correctIndex) {
            btn.classList.add('incorrect');
            playWrongSound();
        }
    });
    
    const feedback = document.getElementById('feedback');
    if (selectedIndex === correctIndex) {
        score++;
        feedback.innerHTML = '✅ <strong>CORRECT!</strong> Excellent!';
        feedback.className = 'feedback correct show';
    } else {
        feedback.innerHTML = `❌ <strong>WRONG!</strong> Correct: <strong>${String.fromCharCode(65 + correctIndex)}</strong>`;
        feedback.className = 'feedback incorrect show';
    }
    
    document.getElementById('nextBtn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < totalQuestions) {
        showQuestion();
    } else {
        showResults();
    }
}

function updateProgress() {
    const progress = ((currentQuestion) / totalQuestions) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
}

function showResults() {
    const percentage = Math.round((score / totalQuestions) * 100);
    document.getElementById('finalScore').textContent = `${score} / ${totalQuestions}`;
    
    const gradeBadge = document.getElementById('gradeBadge');
    const scoreMessage = document.getElementById('scoreMessage');
    const resultsStats = document.getElementById('resultsStats');
    
    let gradeText = '', gradeColor = '';
    
    if (percentage >= 90) {
        gradeText = '🌟 EXPERT (A+)';
        gradeColor = '#2ecc71';
        createConfetti();
    } else if (percentage >= 80) {
        gradeText = '🎯 EXCELLENT (A)';
        gradeColor = '#3498db';
    } else if (percentage >= 70) {
        gradeText = '👍 VERY GOOD (B)';
        gradeColor = '#f39c12';
    } else if (percentage >= 60) {
        gradeText = '📚 GOOD (C)';
        gradeColor = '#9b59b6';
    } else {
        gradeText = '🔄 NEEDS REVIEW (D)';
        gradeColor = '#e74c3c';
    }
    
    gradeBadge.textContent = gradeText;
    gradeBadge.style.background = `linear-gradient(45deg, ${gradeColor}, ${gradeColor}cc)`;
    
    resultsStats.innerHTML = `
        <div class="stat-card">
            <span class="stat-number" style="color: #2ecc71">${score}</span>
            <span class="stat-label">CORRECT</span>
        </div>
        <div class="stat-card">
            <span class="stat-number" style="color: #e74c3c">${totalQuestions - score}</span>
            <span class="stat-label">WRONG</span>
        </div>
        <div class="stat-card">
            <span class="stat-number" style="color: ${gradeColor}">${percentage}%</span>
            <span class="stat-label">FINAL SCORE</span>
        </div>
    `;
    
    scoreMessage.innerHTML = `You completed <strong>${totalQuestions}</strong> questions<br>Your performance: <strong>${percentage}%</strong>`;
    showScreen('results');
}

function createConfetti() {
    const confetti = document.getElementById('confetti');
    for (let i = 0; i < 100; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = `hsl(${Math.random() * 60}, 70%, 60%)`;
        piece.style.animationDelay = Math.random() * 2 + 's';
        confetti.appendChild(piece);
    }
    setTimeout(() => confetti.innerHTML = '', 10000);
}

function restartQuiz() {
    showScreen('setup');
    document.getElementById('questionCount').value = 15;
    updateCount();
}

function downloadResults() {
    const percentage = Math.round((score / totalQuestions) * 100);
    const date = new Date().toLocaleString();
    const resultsText = `🌐 Network Fundamentals Quiz Results
📅 Date: ${date}
📊 Total Questions: ${totalQuestions}
✅ Correct Answers: ${score}
❌ Wrong Answers: ${totalQuestions - score}
🎯 Final Score: ${percentage}%
🏆 Grade: ${document.getElementById('gradeBadge').textContent}

Excellent work! 🎉`;

    const blob = new Blob([resultsText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Network_Quiz_Results_${percentage}%_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function createAdvancedParticles() {
    const container = document.getElementById('particles');
    ['blue', 'green', 'purple'].forEach(color => {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = `particle ${color}`;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (12 + Math.random() * 15) + 's';
            container.appendChild(particle);
        }
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    createAdvancedParticles();
    document.getElementById('questionCount').addEventListener('input', updateCount);
});
