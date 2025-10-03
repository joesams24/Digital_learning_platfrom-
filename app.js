// Language translations
const translations = {
    en: {
        // App Title
        appTitle: "Digital Learning Platform",
        
        // Navigation
        navHome: "Home",
        navAssessment: "Assessment",
        navDashboard: "Dashboard",
        navAssignments: "Assignments",

        // Home Page
        welcomeTitle: "Welcome, Student!",
        welcomeSubtitle: "Select a subject to access learning materials and resources.",
        mathTitle: "Mathematics",
        mathDesc: "Access PDFs, lecture videos, and study materials.",
        mathBtn: "View Resources",
        scienceTitle: "Science",
        scienceDesc: "Access PDFs, lecture videos, and study materials.",
        scienceBtn: "View Resources",
        historyTitle: "History",
        historyDesc: "Access PDFs, lecture videos, and study materials.",
        historyBtn: "View Resources",

        // Assessment Page
        assessmentTitle: "Assessment Center",
        assessmentSubtitle: "Select a subject and topic to generate your test",
        assessmentMathTitle: "Mathematics",
        assessmentMathDesc: "Algebra, Geometry, Calculus, Statistics",
        assessmentMathBtn: "View Topics",
        assessmentScienceTitle: "Science",
        assessmentScienceDesc: "Physics, Chemistry, Biology, Earth Science",
        assessmentScienceBtn: "View Topics",
        assessmentHistoryTitle: "History",
        assessmentHistoryDesc: "Ancient, Medieval, Modern, World History",
        assessmentHistoryBtn: "View Topics",
        testMessageTitle: "Test is being generated...",
        testMessageText: "Please wait while we prepare your assessment for",

        // Dashboard Page
        dashboardTitle: "Student Performance Dashboard",
        dashboardSubtitle: "Track your progress and performance across all subjects",
        overallScore: "Overall Score",
        completedTests: "Tests Completed",
        assignmentsSubmitted: "Assignments",
        scoreTrend: "5% from last month",
        testsTrend: "8 this month",
        assignmentsTrend: "All submitted",
        subjectPerformanceTitle: "Subject-wise Performance",
        mathPerformance: "Mathematics",
        sciencePerformance: "Science",
        historyPerformance: "History",
        mathLastTest: "Last test: 92%",
        scienceLastTest: "Last test: 80%",
        historyLastTest: "Last test: 95%",
        recentActivityTitle: "Recent Activity",
        activityMath: "Mathematics Test - Algebra",
        activityMathDesc: "Completed • Score: 92%",
        activityMathTime: "2 hours ago",
        activityScience: "Science Assignment",
        activityScienceDesc: "Submitted • Physics Lab Report",
        activityScienceTime: "1 day ago",
        activityHistory: "History Quiz",
        activityHistoryDesc: "Completed • Score: 95%",
        activityHistoryTime: "2 days ago",

        // Assignments Page
        assignmentsTitle: "Assignment Submission",
        assignmentsSubtitle: "Upload your completed assignments here",
        uploadTitle: "Upload Assignment",
        uploadDesc: "Select your assignment file to upload (PDF, DOC, DOCX)",
        subjectLabel: "Select Subject:",
        assignmentLabel: "Assignment Title:",
        fileUploadText: "Drag & drop your file here or click to browse",
        browseText: "Browse Files",
        submitText: "Submit Assignment",
        submissionsTitle: "Recent Submissions",
        submissionMath: "Algebra Problem Set",
        submissionMathDesc: "Mathematics • Submitted: 2 hours ago",
        submissionMathStatus: "Under Review",
        submissionScience: "Physics Lab Report",
        submissionScienceDesc: "Science • Submitted: 1 day ago",
        submissionScienceStatus: "Graded: 85%",
        successTitle: "Assignment Submitted Successfully!",
        successText: "Your assignment has been uploaded and is under review.",

        // User Menu
        offlineModeText: "Offline Mode",
        settingsText: "Settings",
        helpText: "Help",
        logoutText: "Logout",

        // Authentication
        authRequiredTitle: "Authentication Required",
        authRequiredMessage: "Please login to access the platform.",
        loginRedirectBtn: "Go to Login",

        // Modal Titles
        mathResourcesTitle: "Mathematics Resources",
        scienceResourcesTitle: "Science Resources", 
        historyResourcesTitle: "History Resources",
        mathTopicsTitle: "Mathematics Topics",
        scienceTopicsTitle: "Science Topics",
        historyTopicsTitle: "History Topics"
    },
    ta: {
        // App Title
        appTitle: "டிஜிட்டல் கல்வி தளம்",
        
        // Navigation
        navHome: "முகப்பு",
        navAssessment: "மதிப்பீடு",
        navDashboard: "டாஷ்போர்டு",
        navAssignments: "பணிகள்",

        // Home Page
        welcomeTitle: "வரவேற்கிறோம், மாணவர்!",
        welcomeSubtitle: "கற்றல் பொருட்கள் மற்றும் வளங்களை அணுக ஒரு பாடத்தைத் தேர்ந்தெடுக்கவும்.",
        mathTitle: "கணிதம்",
        mathDesc: "PDF கோப்புகள், விரிவுரை வீடியோக்கள் மற்றும் படிப்புப் பொருட்களை அணுகவும்.",
        mathBtn: "வளங்களைக் காண்க",
        scienceTitle: "அறிவியல்",
        scienceDesc: "PDF கோப்புகள், விரிவுரை வீடியோக்கள் மற்றும் படிப்புப் பொருட்களை அணுகவும்.",
        scienceBtn: "வளங்களைக் காண்க",
        historyTitle: "வரலாறு",
        historyDesc: "PDF கோப்புகள், விரிவுரை வீடியோக்கள் மற்றும் படிப்புப் பொருட்களை அணுகவும்.",
        historyBtn: "வளங்களைக் காண்க",

        // Assessment Page
        assessmentTitle: "மதிப்பீட்டு மையம்",
        assessmentSubtitle: "உங்கள் சோதனையை உருவாக்க ஒரு பாடம் மற்றும் தலைப்பைத் தேர்ந்தெடுக்கவும்",
        assessmentMathTitle: "கணிதம்",
        assessmentMathDesc: "இயற்கணிதம், வடிவியல், நுண்கணிதம், புள்ளியியல்",
        assessmentMathBtn: "தலைப்புகளைக் காண்க",
        assessmentScienceTitle: "அறிவியல்",
        assessmentScienceDesc: "இயற்பியல், வேதியியல், உயிரியல், பூமி அறிவியல்",
        assessmentScienceBtn: "தலைப்புகளைக் காண்க",
        assessmentHistoryTitle: "வரலாறு",
        assessmentHistoryDesc: "பண்டைய, மத்தியகால, நவீன, உலக வரலாறு",
        assessmentHistoryBtn: "தலைப்புகளைக் காண்க",
        testMessageTitle: "சோதனை உருவாக்கப்படுகிறது...",
        testMessageText: "தயவுசெய்து காத்திருக்கவும், நாங்கள் உங்கள் மதிப்பீட்டைத் தயார் செய்கிறோம்",

        // Dashboard Page
        dashboardTitle: "மாணவர் செயல்திறன் டாஷ்போர்டு",
        dashboardSubtitle: "அனைத்து பாடங்களிலும் உங்கள் முன்னேற்றம் மற்றும் செயல்திறனைக் கண்காணிக்கவும்",
        overallScore: "மொத்த மதிப்பெண்",
        completedTests: "முடிக்கப்பட்ட சோதனைகள்",
        assignmentsSubmitted: "பணிகள்",
        scoreTrend: "கடந்த மாதத்தில் 5%",
        testsTrend: "இந்த மாதம் 8",
        assignmentsTrend: "அனைத்தும் சமர்ப்பிக்கப்பட்டது",
        subjectPerformanceTitle: "பாடம் வாரியான செயல்திறன்",
        mathPerformance: "கணிதம்",
        sciencePerformance: "அறிவியல்",
        historyPerformance: "வரலாறு",
        mathLastTest: "கடைசி சோதனை: 92%",
        scienceLastTest: "கடைசி சோதனை: 80%",
        historyLastTest: "கடைசி சோதனை: 95%",
        recentActivityTitle: "சமீபத்திய செயல்பாடு",
        activityMath: "கணித சோதனை - இயற்கணிதம்",
        activityMathDesc: "முடிக்கப்பட்டது • மதிப்பெண்: 92%",
        activityMathTime: "2 மணி நேரம் முன்பு",
        activityScience: "அறிவியல் பணி",
        activityScienceDesc: "சமர்ப்பிக்கப்பட்டது • இயற்பியல் ஆய்வக அறிக்கை",
        activityScienceTime: "1 நாள் முன்பு",
        activityHistory: "வரலாற்று வினாடி வினா",
        activityHistoryDesc: "முடிக்கப்பட்டது • மதிப்பெண்: 95%",
        activityHistoryTime: "2 நாட்கள் முன்பு",

        // Assignments Page
        assignmentsTitle: "பணி சமர்ப்பிப்பு",
        assignmentsSubtitle: "உங்கள் முடிக்கப்பட்ட பணிகளை இங்கே பதிவேற்றவும்",
        uploadTitle: "பணியை பதிவேற்றவும்",
        uploadDesc: "பதிவேற்ற உங்கள் பணி கோப்பைத் தேர்ந்தெடுக்கவும் (PDF, DOC, DOCX)",
        subjectLabel: "பாடத்தைத் தேர்ந்தெடுக்கவும்:",
        assignmentLabel: "பணி தலைப்பு:",
        fileUploadText: "உங்கள் கோப்பை இங்கே இழுத்து விடவும் அல்லது பிரௌஸ் செய்ய கிளிக் செய்யவும்",
        browseText: "கோப்புகளைத் தேடவும்",
        submitText: "பணியை சமர்ப்பிக்கவும்",
        submissionsTitle: "சமீபத்திய சமர்ப்பிப்புகள்",
        submissionMath: "இயற்கணித சிக்கல் தொகுப்பு",
        submissionMathDesc: "கணிதம் • சமர்ப்பிக்கப்பட்டது: 2 மணி நேரம் முன்பு",
        submissionMathStatus: "மதிப்பாய்வில்",
        submissionScience: "இயற்பியல் ஆய்வக அறிக்கை",
        submissionScienceDesc: "அறிவியல் • சமர்ப்பிக்கப்பட்டது: 1 நாள் முன்பு",
        submissionScienceStatus: "மதிப்பெண்: 85%",
        successTitle: "பணி வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
        successText: "உங்கள் பணி பதிவேற்றப்பட்டது மற்றும் மதிப்பாய்வில் உள்ளது.",

        // User Menu
        offlineModeText: "ஆஃப்லைன் பயன்முறை",
        settingsText: "அமைப்புகள்",
        helpText: "உதவி",
        logoutText: "வெளியேறு",

        // Authentication
        authRequiredTitle: "அங்கீகாரம் தேவை",
        authRequiredMessage: "தளத்தை அணுக உள்நுழையவும்.",
        loginRedirectBtn: "உள்நுழைய செல்லவும்",

        // Modal Titles
        mathResourcesTitle: "கணித வளங்கள்",
        scienceResourcesTitle: "அறிவியல் வளங்கள்",
        historyResourcesTitle: "வரலாற்று வளங்கள்",
        mathTopicsTitle: "கணித தலைப்புகள்",
        scienceTopicsTitle: "அறிவியல் தலைப்புகள்", 
        historyTopicsTitle: "வரலாற்றுத் தலைப்புகள்"
    },
    hi: {
        // App Title
        appTitle: "डिजिटल लर्निंग प्लेटफ़ॉर्म",
        
        // Navigation
        navHome: "होम",
        navAssessment: "असाइनमेंट",
        navDashboard: "डैशबोर्ड",
        navAssignments: "असाइनमेंट",

        // Home Page
        welcomeTitle: "स्वागत है, छात्र!",
        welcomeSubtitle: "सीखने की सामग्री और संसाधनों तक पहुंचने के लिए एक विषय चुनें।",
        mathTitle: "गणित",
        mathDesc: "PDFs, लेक्चर वीडियो और अध्ययन सामग्री तक पहुंचें।",
        mathBtn: "संसाधन देखें",
        scienceTitle: "विज्ञान",
        scienceDesc: "PDFs, लेक्चर वीडियो और अध्ययन सामग्री तक पहुंचें।",
        scienceBtn: "संसाधन देखें",
        historyTitle: "इतिहास",
        historyDesc: "PDFs, लेक्चर वीडियो और अध्ययन सामग्री तक पहुंचें।",
        historyBtn: "संसाधन देखें",

        // Assessment Page
        assessmentTitle: "असाइनमेंट सेंटर",
        assessmentSubtitle: "अपना टेस्ट जनरेट करने के लिए एक विषय और टॉपिक चुनें",
        assessmentMathTitle: "गणित",
        assessmentMathDesc: "बीजगणित, ज्यामिति, कैलकुलस, सांख्यिकी",
        assessmentMathBtn: "टॉपिक देखें",
        assessmentScienceTitle: "विज्ञान",
        assessmentScienceDesc: "भौतिकी, रसायन विज्ञान, जीवविज्ञान, पृथ्वी विज्ञान",
        assessmentScienceBtn: "टॉपिक देखें",
        assessmentHistoryTitle: "इतिहास",
        assessmentHistoryDesc: "प्राचीन, मध्यकालीन, आधुनिक, विश्व इतिहास",
        assessmentHistoryBtn: "टॉपिक देखें",
        testMessageTitle: "टेस्ट जनरेट किया जा रहा है...",
        testMessageText: "कृपया प्रतीक्षा करें, हम आपके लिए असाइनमेंट तैयार कर रहे हैं",

        // Dashboard Page
        dashboardTitle: "छात्र प्रदर्शन डैशबोर्ड",
        dashboardSubtitle: "सभी विषयों में अपनी प्रगति और प्रदर्शन को ट्रैक करें",
        overallScore: "कुल स्कोर",
        completedTests: "पूर्ण टेस्ट",
        assignmentsSubmitted: "असाइनमेंट",
        scoreTrend: "पिछले महीने से 5%",
        testsTrend: "इस महीने 8",
        assignmentsTrend: "सभी सबमिट किए गए",
        subjectPerformanceTitle: "विषय-वार प्रदर्शन",
        mathPerformance: "गणित",
        sciencePerformance: "विज्ञान",
        historyPerformance: "इतिहास",
        mathLastTest: "अंतिम टेस्ट: 92%",
        scienceLastTest: "अंतिम टेस्ट: 80%",
        historyLastTest: "अंतिम टेस्ट: 95%",
        recentActivityTitle: "हाल की गतिविधि",
        activityMath: "गणित टेस्ट - बीजगणित",
        activityMathDesc: "पूर्ण • स्कोर: 92%",
        activityMathTime: "2 घंटे पहले",
        activityScience: "विज्ञान असाइनमेंट",
        activityScienceDesc: "सबमिट • भौतिकी लैब रिपोर्ट",
        activityScienceTime: "1 दिन पहले",
        activityHistory: "इतिहास क्विज",
        activityHistoryDesc: "पूर्ण • स्कोर: 95%",
        activityHistoryTime: "2 दिन पहले",

        // Assignments Page
        assignmentsTitle: "असाइनमेंट सबमिशन",
        assignmentsSubtitle: "अपने पूर्ण असाइनमेंट यहां अपलोड करें",
        uploadTitle: "असाइनमेंट अपलोड करें",
        uploadDesc: "अपलोड करने के लिए अपनी असाइनमेंट फ़ाइल चुनें (PDF, DOC, DOCX)",
        subjectLabel: "विषय चुनें:",
        assignmentLabel: "असाइनमेंट शीर्षक:",
        fileUploadText: "अपनी फ़ाइल यहां खींचें और छोड़ें या ब्राउज़ करने के लिए क्लिक करें",
        browseText: "फ़ाइलें ब्राउज़ करें",
        submitText: "असाइनमेंट सबमिट करें",
        submissionsTitle: "हाल की सबमिशन",
        submissionMath: "बीजगणित समस्या सेट",
        submissionMathDesc: "गणित • सबमिट: 2 घंटे पहले",
        submissionMathStatus: "समीक्षा के अधीन",
        submissionScience: "भौतिकी लैब रिपोर्ट",
        submissionScienceDesc: "विज्ञान • सबमिट: 1 दिन पहले",
        submissionScienceStatus: "ग्रेड: 85%",
        successTitle: "असाइनमेंट सफलतापूर्वक सबमिट हो गया!",
        successText: "आपका असाइनमेंट अपलोड हो गया है और समीक्षा के अधीन है।",

        // User Menu
        offlineModeText: "ऑफलाइन मोड",
        settingsText: "सेटिंग्स",
        helpText: "मदद",
        logoutText: "लॉगआउट",

        // Authentication
        authRequiredTitle: "प्रमाणीकरण आवश्यक",
        authRequiredMessage: "प्लेटफ़ॉर्म तक पहुंचने के लिए कृपया लॉगिन करें।",
        loginRedirectBtn: "लॉगिन पर जाएं",

        // Modal Titles
        mathResourcesTitle: "गणित संसाधन",
        scienceResourcesTitle: "विज्ञान संसाधन",
        historyResourcesTitle: "इतिहास संसाधन",
        mathTopicsTitle: "गणित विषय",
        scienceTopicsTitle: "विज्ञान विषय",
        historyTopicsTitle: "इतिहास विषय"
    }
};

// Current language
let currentLanguage = 'en';

// Subject topics data
const subjectTopics = {
    math: {
        en: ["Algebra", "Geometry", "Calculus", "Statistics", "Trigonometry"],
        ta: ["இயற்கணிதம்", "வடிவியல்", "நுண்கணிதம்", "புள்ளியியல்", "τριγωνομετρία"],
        hi: ["बीजगणित", "ज्यामिति", "कैलकुलस", "सांख्यिकी", "त्रिकोणमिति"]
    },
    science: {
        en: ["Physics", "Chemistry", "Biology", "Earth Science", "Environmental Science"],
        ta: ["இயற்பியல்", "வேதியியல்", "உயிரியல்", "பூமி அறிவியல்", "சுற்றுச்சூழல் அறிவியல்"],
        hi: ["भौतिकी", "रसायन विज्ञान", "जीवविज्ञान", "पृथ्वी विज्ञान", "पर्यावरण विज्ञान"]
    },
    history: {
        en: ["Ancient History", "Medieval History", "Modern History", "World History", "Indian History"],
        ta: ["பண்டைய வரலாறு", "மத்தியகால வரலாறு", "நவீன வரலாறு", "உலக வரலாறு", "இந்திய வரலாறு"],
        hi: ["प्राचीन इतिहास", "मध्यकालीन इतिहास", "आधुनिक इतिहास", "विश्व इतिहास", "भारतीय इतिहास"]
    }
};

// Subject resources data
const subjectResources = {
    math: {
        en: [
            { name: "Algebra Basics", type: "PDF", size: "2.4 MB" },
            { name: "Geometry Fundamentals", type: "PDF", size: "3.1 MB" },
            { name: "Calculus Lecture 1", type: "Video", size: "45 min" },
            { name: "Statistics Guide", type: "PDF", size: "1.8 MB" },
            { name: "Advanced Mathematics", type: "Video", size: "1.2 hours" }
        ],
        ta: [
            { name: "இயற்கணித அடிப்படைகள்", type: "PDF", size: "2.4 MB" },
            { name: "வடிவியல் அடிப்படைகள்", type: "PDF", size: "3.1 MB" },
            { name: "நுண்கணித விரிவுரை 1", type: "Video", size: "45 min" },
            { name: "புள்ளியியல் வழிகாட்டி", type: "PDF", size: "1.8 MB" },
            { name: "மேம்பட்ட கணிதம்", type: "Video", size: "1.2 hours" }
        ],
        hi: [
            { name: "बीजगणित मूल बातें", type: "PDF", size: "2.4 MB" },
            { name: "ज्यामिति मूल बातें", type: "PDF", size: "3.1 MB" },
            { name: "कैलकुलस लेक्चर 1", type: "Video", size: "45 min" },
            { name: "सांख्यिकी गाइड", type: "PDF", size: "1.8 MB" },
            { name: "उन्नत गणित", type: "Video", size: "1.2 hours" }
        ]
    },
    science: {
        en: [
            { name: "Physics Fundamentals", type: "PDF", size: "2.8 MB" },
            { name: "Chemistry Basics", type: "PDF", size: "2.1 MB" },
            { name: "Biology Lecture 1", type: "Video", size: "38 min" },
            { name: "Earth Science Guide", type: "PDF", size: "3.2 MB" },
            { name: "Environmental Studies", type: "Video", size: "52 min" }
        ],
        ta: [
            { name: "இயற்பியல் அடிப்படைகள்", type: "PDF", size: "2.8 MB" },
            { name: "வேதியியல் அடிப்படைகள்", type: "PDF", size: "2.1 MB" },
            { name: "உயிரியல் விரிவுரை 1", type: "Video", size: "38 min" },
            { name: "பூமி அறிவியல் வழிகாட்டி", type: "PDF", size: "3.2 MB" },
            { name: "சுற்றுச்சூழல் படிப்புகள்", type: "Video", size: "52 min" }
        ],
        hi: [
            { name: "भौतिकी मूल बातें", type: "PDF", size: "2.8 MB" },
            { name: "रसायन विज्ञान मूल बातें", type: "PDF", size: "2.1 MB" },
            { name: "जीवविज्ञान लेक्चर 1", type: "Video", size: "38 min" },
            { name: "पृथ्वी विज्ञान गाइड", type: "PDF", size: "3.2 MB" },
            { name: "पर्यावरण अध्ययन", type: "Video", size: "52 min" }
        ]
    },
    history: {
        en: [
            { name: "Ancient Civilizations", type: "PDF", size: "2.5 MB" },
            { name: "Medieval Europe", type: "PDF", size: "2.9 MB" },
            { name: "Modern History Lecture", type: "Video", size: "41 min" },
            { name: "World History Guide", type: "PDF", size: "3.4 MB" },
            { name: "Indian History Overview", type: "Video", size: "58 min" }
        ],
        ta: [
            { name: "பண்டைய நாகரிகங்கள்", type: "PDF", size: "2.5 MB" },
            { name: "மத்தியகால ஐரோப்பா", type: "PDF", size: "2.9 MB" },
            { name: "நவீன வரலாற்று விரிவுரை", type: "Video", size: "41 min" },
            { name: "உலக வரலாற்று வழிகாட்டி", type: "PDF", size: "3.4 MB" },
            { name: "இந்திய வரலாற்று கண்ணோட்டம்", type: "Video", size: "58 min" }
        ],
        hi: [
            { name: "प्राचीन सभ्यताएं", type: "PDF", size: "2.5 MB" },
            { name: "मध्यकालीन यूरोप", type: "PDF", size: "2.9 MB" },
            { name: "आधुनिक इतिहास लेक्चर", type: "Video", size: "41 min" },
            { name: "विश्व इतिहास गाइड", type: "PDF", size: "3.4 MB" },
            { name: "भारतीय इतिहास अवलोकन", type: "Video", size: "58 min" }
        ]
    }
};

// Initialize the application
function init() {
    console.log('Initializing application...');
    
    // Set up event listeners first
    setupEventListeners();
    
    // Check authentication
    initAuth();
    
    // Apply initial translations
    applyTranslations();
    
    // Show home page by default
    showPage('home');
    
    console.log('Application initialized successfully');
}

// Set up all event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            showPage(page);
            setActiveNav(link);
        });
    });

    // Language switcher - FIXED
    const languageBtn = document.getElementById('languageBtn');
    const languageDropdown = document.getElementById('languageDropdown');
    
    if (languageBtn && languageDropdown) {
        console.log('Language switcher elements found');
        
        languageBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Language button clicked');
            languageDropdown.classList.toggle('hidden');
        });

        // Language options
        const languageOptions = document.querySelectorAll('.language-option');
        languageOptions.forEach(option => {
            option.addEventListener('click', function(e) {
                e.stopPropagation();
                const lang = this.getAttribute('data-lang');
                console.log('Language selected:', lang);
                switchLanguage(lang);
            });
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!languageBtn.contains(e.target) && !languageDropdown.contains(e.target)) {
                languageDropdown.classList.add('hidden');
            }
        });
    } else {
        console.log('Language switcher elements not found');
    }

    // Resource buttons
    const resourceBtns = document.querySelectorAll('.resource-btn');
    resourceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const subject = btn.getAttribute('data-subject');
            handleResourceButton(subject);
        });
    });

    // Modal close buttons
    const closeResources = document.getElementById('closeResources');
    const closeTopics = document.getElementById('closeTopics');
    const closeTestMessage = document.getElementById('closeTestMessage');
    const closeSuccessMessage = document.getElementById('closeSuccessMessage');

    if (closeResources) closeResources.addEventListener('click', closeResourcesModal);
    if (closeTopics) closeTopics.addEventListener('click', closeTopicsModal);
    if (closeTestMessage) closeTestMessage.addEventListener('click', closeTestMessageModal);
    if (closeSuccessMessage) closeSuccessMessage.addEventListener('click', closeSuccessMessageModal);

    // File upload handling
    setupFileUpload();

    // Close modals when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.add('hidden');
        }
    });

    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });

    
    console.log('Event listeners setup completed');
}

// Switch language function
function switchLanguage(lang) {
    console.log('Switching language to:', lang);
    currentLanguage = lang;
    
    // Update active language option
    const languageOptions = document.querySelectorAll('.language-option');
    languageOptions.forEach(option => {
        const optionLang = option.getAttribute('data-lang');
        if (optionLang === lang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
    
    // Apply translations
    applyTranslations();
    
    // Close dropdown
    const languageDropdown = document.getElementById('languageDropdown');
    if (languageDropdown) {
        languageDropdown.classList.add('hidden');
    }
    
    console.log('Language switched to:', lang);
}

// Apply translations to all elements
function applyTranslations() {
    console.log('Applying translations for language:', currentLanguage);
    const t = translations[currentLanguage];
    
    if (!t) {
        console.error('No translations found for language:', currentLanguage);
        return;
    }
    
    // Update all elements with translations
    for (const [key, value] of Object.entries(t)) {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'INPUT' || element.tagName === 'SELECT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else {
                element.textContent = value;
            }
            console.log('Translated element:', key, 'to:', value);
        } else {
            console.log('Element not found:', key);
        }
    }
    
    // Update current language display
    const currentLanguageDisplay = document.getElementById('currentLanguage');
    if (currentLanguageDisplay) {
        const languageNames = {
            en: 'English',
            ta: 'தமிழ்',
            hi: 'हिन्दी'
        };
        currentLanguageDisplay.textContent = languageNames[currentLanguage] || 'English';
        console.log('Updated language display to:', languageNames[currentLanguage]);
    }
    
    console.log('Translations applied successfully');
}

// Show specific page
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Set active navigation link
function setActiveNav(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Handle resource button clicks
function handleResourceButton(subject) {
    if (subject.includes('assessment')) {
        showTopics(subject.replace('-assessment', ''));
    } else {
        showResources(subject);
    }
}

// Show resources modal
function showResources(subject) {
    const modal = document.getElementById('resourcesModal');
    const title = document.getElementById('modalTitle');
    const resourcesList = document.querySelector('.resources-list');
    
    if (!modal || !title || !resourcesList) {
        console.error('Resources modal elements not found');
        return;
    }
    
    // Set modal title based on subject and language
    const titleKey = `${subject}ResourcesTitle`;
    title.textContent = translations[currentLanguage]?.[titleKey] || `${subject} Resources`;
    
    // Clear existing resources
    resourcesList.innerHTML = '';
    
    // Get resources for the subject and current language
    const resources = subjectResources[subject]?.[currentLanguage] || [];
    
    if (resources.length === 0) {
        resourcesList.innerHTML = '<div class="no-resources">No resources available</div>';
        return;
    }
    
    // Add resources to the list
    resources.forEach(resource => {
        const resourceItem = document.createElement('div');
        resourceItem.className = 'resource-item';
        resourceItem.innerHTML = `
            <i class="fas ${resource.type === 'Video' ? 'fa-video' : 'fa-file-pdf'}"></i>
            <div class="resource-info">
                <h4>${resource.name}</h4>
                <p>${resource.type} • ${resource.size}</p>
            </div>
            <button class="download-btn">
                <i class="fas fa-download"></i>
            </button>
        `;
        resourcesList.appendChild(resourceItem);
    });
    
    modal.classList.remove('hidden');
}

// Show topics modal
function showTopics(subject) {
    const modal = document.getElementById('topicsModal');
    const title = document.getElementById('topicsModalTitle');
    const topicsList = document.querySelector('.topics-list');
    
    if (!modal || !title || !topicsList) {
        console.error('Topics modal elements not found');
        return;
    }
    
    // Set modal title based on subject and language
    const titleKey = `${subject}TopicsTitle`;
    title.textContent = translations[currentLanguage]?.[titleKey] || `${subject} Topics`;
    
    // Clear existing topics
    topicsList.innerHTML = '';
    
    // Get topics for the subject and current language
    const topics = subjectTopics[subject]?.[currentLanguage] || [];
    
    if (topics.length === 0) {
        topicsList.innerHTML = '<div class="no-topics">No topics available</div>';
        return;
    }
    
    // Add topics to the list
    topics.forEach(topic => {
        const topicItem = document.createElement('div');
        topicItem.className = 'topic-item';
        topicItem.setAttribute('data-topic', topic);
        topicItem.innerHTML = `
            <i class="fas ${getTopicIcon(subject)}"></i>
            <span>${topic}</span>
        `;
        
        // Add click event to generate test
        topicItem.addEventListener('click', () => {
            generateTest(topic);
        });
        
        topicsList.appendChild(topicItem);
    });
    
    modal.classList.remove('hidden');
}

// Get appropriate icon for topic based on subject
function getTopicIcon(subject) {
    const icons = {
        math: 'fa-square-root-variable',
        science: 'fa-flask',
        history: 'fa-monument'
    };
    return icons[subject] || 'fa-book';
}

// Close resources modal
function closeResourcesModal() {
    const modal = document.getElementById('resourcesModal');
    if (modal) modal.classList.add('hidden');
}

// Close topics modal
function closeTopicsModal() {
    const modal = document.getElementById('topicsModal');
    if (modal) modal.classList.add('hidden');
}

// Generate test
function generateTest(topic) {
    closeTopicsModal();
    const messageBox = document.getElementById('testMessage');
    const topicName = document.getElementById('topicName');
    
    if (!messageBox || !topicName) {
        console.error('Test message elements not found');
        return;
    }
    
    topicName.textContent = topic;
    messageBox.classList.remove('hidden');
}

// Close test message
function closeTestMessageModal() {
    const messageBox = document.getElementById('testMessage');
    if (messageBox) messageBox.classList.add('hidden');
}

// Show success message
function showSuccessMessage() {
    const messageBox = document.getElementById('successMessage');
    if (messageBox) messageBox.classList.remove('hidden');
}

// Close success message
function closeSuccessMessageModal() {
    const messageBox = document.getElementById('successMessage');
    if (messageBox) messageBox.classList.add('hidden');
}

// Close all modals
function closeAllModals() {
    document.querySelectorAll('.modal, .message-box').forEach(modal => {
        modal.classList.add('hidden');
    });
}

// Authentication functionality
function initAuth() {
    // Check if user is logged in
    checkAuthStatus();
    
    // Setup user menu
    setupUserMenu();
    
    // Setup logout functionality
    setupLogout();
}

// Check authentication status
function checkAuthStatus() {
    const sessionData = localStorage.getItem('learningPlatformSession') || 
                       sessionStorage.getItem('learningPlatformSession');
    
    if (!sessionData) {
        // Show authentication required message
        showAuthRequired();
        return;
    }
    
    // User is authenticated, hide auth message and show content
    hideAuthRequired();
    
    try {
        const { username } = JSON.parse(sessionData);
        const usernameDisplay = document.getElementById('usernameDisplay');
        const dropdownUsername = document.getElementById('dropdownUsername');
        const userEmail = document.getElementById('userEmail');
        
        if (usernameDisplay) usernameDisplay.textContent = username;
        if (dropdownUsername) dropdownUsername.textContent = username;
        
        // Set user email based on username
        if (userEmail) {
            const userEmailText = `${username}@school.edu`;
            userEmail.textContent = userEmailText;
        }
    } catch (error) {
        console.error('Error parsing session data:', error);
        showAuthRequired();
    }
}

// Show authentication required message
function showAuthRequired() {
    const authRequired = document.getElementById('authRequired');
    if (authRequired) {
        authRequired.classList.remove('hidden');
    }
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.add('hidden'));
}

// Hide authentication required message
function hideAuthRequired() {
    const authRequired = document.getElementById('authRequired');
    if (authRequired) {
        authRequired.classList.add('hidden');
    }
}

// Redirect to login page
function redirectToLogin() {
    window.location.href = 'login.html';
}

// Setup user menu dropdown
function setupUserMenu() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('hidden');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            userDropdown.classList.add('hidden');
        });

        // Prevent dropdown from closing when clicking inside
        userDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

// Setup logout functionality
function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show confirmation dialog
            if (confirm('Are you sure you want to logout?')) {
                // Clear session data
                localStorage.removeItem('learningPlatformSession');
                sessionStorage.removeItem('learningPlatformSession');
                
                // Redirect to login page
                window.location.href = 'login.html';
            }
        });
    }
}

// Set up file upload functionality
function setupFileUpload() {
    const fileInput = document.getElementById('fileInput');
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInfo = document.getElementById('fileInfo');
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    const uploadForm = document.getElementById('uploadForm');
    const browseBtn = document.querySelector('.browse-btn');
    const removeBtn = document.querySelector('.remove-btn');

    if (!fileInput || !fileUploadArea) {
        console.log('File upload elements not found');
        return;
    }

    // File upload area click
    fileUploadArea.addEventListener('click', () => fileInput.click());
    if (browseBtn) browseBtn.addEventListener('click', () => fileInput.click());

    // Drag and drop
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.classList.add('dragover');
    });

    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.classList.remove('dragover');
    });

    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFileSelect(e.target.files[0]);
        }
    });

    // Remove file
    if (removeBtn) {
        removeBtn.addEventListener('click', removeFile);
    }

    // Form submission
    if (uploadForm) {
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!fileInput.files.length) {
                alert(currentLanguage === 'en' ? 'Please select a file to upload' :
                      currentLanguage === 'ta' ? 'பதிவேற்ற ஒரு கோப்பைத் தேர்ந்தெடுக்கவும்' :
                      'अपलोड करने के लिए एक फ़ाइल चुनें');
                return;
            }
            showSuccessMessage();
            uploadForm.reset();
            removeFile();
        });
    }

    function handleFileSelect(file) {
        // Validate file type
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!allowedTypes.includes(file.type)) {
            alert(currentLanguage === 'en' ? 'Please select a PDF, DOC, or DOCX file' :
                  currentLanguage === 'ta' ? 'PDF, DOC அல்லது DOCX கோப்பைத் தேர்ந்தெடுக்கவும்' :
                  'कृपया PDF, DOC, या DOCX फ़ाइल चुनें');
            return;
        }

        // Validate file size (10MB max)
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            alert(currentLanguage === 'en' ? 'File size must be less than 10MB' :
                  currentLanguage === 'ta' ? 'கோப்பு அளவு 10MBக்கும் குறைவாக இருக்க வேண்டும்' :
                  'फ़ाइल का आकार 10MB से कम होना चाहिए');
            return;
        }

        if (fileName) fileName.textContent = file.name;
        if (fileSize) fileSize.textContent = formatFileSize(file.size);
        if (fileInfo) fileInfo.classList.remove('hidden');
    }

    function removeFile() {
        if (fileInput) fileInput.value = '';
        if (fileInfo) fileInfo.classList.add('hidden');
    }

    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    init();
});