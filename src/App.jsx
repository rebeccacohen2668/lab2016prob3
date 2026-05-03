import React, { useState, useEffect } from 'react';

// --- Components ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-100 ${className}`}>
    {children}
  </div>
);

const QuestionBox = ({ qNum, question, answer, children, solutionComponent }) => {
  const [show, setShow] = useState(false);
  const [studentAnswer, setStudentAnswer] = useState("");

  return (
    <div className="bg-blue-50 rounded-lg p-5 mb-5 border border-blue-200 shadow-sm">
      <div className="font-bold text-blue-800 text-lg mb-2">
        שאלה {qNum}
      </div>
      <div className="text-gray-800 mb-4 font-medium">{question}</div>
      
      {children}

      <div className="mb-3">
        <label className="block text-sm font-bold text-gray-700 mb-1">התשובה שלך:</label>
        <textarea 
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          rows="3"
          placeholder="הקלד/י את תשובתך כאן לפני הצגת הפתרון..."
          value={studentAnswer}
          onChange={(e) => setStudentAnswer(e.target.value)}
        ></textarea>
      </div>

      {!show ? (
        <button
          onClick={() => setShow(true)}
          className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition-colors"
        >
          הראה פתרון
        </button>
      ) : (
        <div className="mt-4 p-4 bg-green-50 border-r-4 border-green-500 rounded text-gray-800 animate-fade-in transition-all duration-500">
          <div className="font-bold text-green-800 mb-2">פתרון רשמי:</div>
          <div className="whitespace-pre-line">{answer}</div>
          {solutionComponent}
        </div>
      )}
    </div>
  );
};

// --- Animated Illustrations ---

const SeedlingIllustration = () => {
  const [isCut, setIsCut] = useState(false);

  return (
    <div className="my-6 text-center bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h4 className="font-bold text-gray-700 mb-4">איור 1: הכנת הנבט לניסוי</h4>
      
      <svg viewBox="0 0 400 180" className="w-full max-w-lg mx-auto bg-white rounded shadow-sm border border-gray-200 p-2 mb-4">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#374151" />
          </marker>
        </defs>
        
        {/* Lower Part (Nebet) - Stays in place */}
        <path d="M 50 100 Q 150 110, 300 100 Q 315 95, 320 80" fill="none" stroke="#22c55e" strokeWidth="4"/>
        <path d="M 50 100 L 20 90 M 50 100 L 15 105 M 50 100 L 25 115" stroke="#22c55e" strokeWidth="2"/>
        
        {/* Labels for Lower Part */}
        <text x="25" y="145" fontSize="14" fill="#374151" fontWeight="bold">שורשון</text>
        <text x="175" y="145" fontSize="14" fill="#374151" fontWeight="bold">תת-פסיג</text>
        <line x1="45" y1="125" x2="45" y2="105" stroke="#374151" markerEnd="url(#arrow)"/>
        <line x1="200" y1="125" x2="200" y2="105" stroke="#374151" markerEnd="url(#arrow)"/>
        
        {/* Bracket for "Nebet" */}
        <path d="M 15 155 L 15 160 L 295 160 L 295 155" fill="none" stroke="#6b7280" strokeWidth="1.5"
              style={{ opacity: isCut ? 1 : 0.3, transition: 'opacity 1s' }}/>
        <text x="130" y="175" fontSize="14" fill={isCut ? "#16a34a" : "#9ca3af"} fontWeight="bold"
              style={{ transition: 'fill 1s' }}>
          "נבט" (לניסוי)
        </text>

        {/* Upper Part (Cotyledons & Leaves) - Moves away when cut */}
        <g style={{ 
            transform: isCut ? 'translateY(-30px) translateX(20px) rotate(10deg)' : 'translateY(0) translateX(0) rotate(0deg)', 
            opacity: isCut ? 0 : 1, 
            transition: 'all 1.5s ease-in-out' 
          }}>
          <path d="M 320 80 Q 330 65, 340 60" fill="none" stroke="#22c55e" strokeWidth="4"/>
          <ellipse cx="340" cy="60" rx="15" ry="8" fill="#86efac" stroke="#166534" strokeWidth="2"/>
          <path d="M 340 60 Q 320 30, 345 10 Q 360 30, 340 60" fill="#16a34a"/>
          <path d="M 340 60 Q 360 30, 370 15 Q 380 40, 340 60" fill="#16a34a"/>
          
          {/* Labels for Upper Part */}
          <text x="280" y="45" fontSize="14" fill="#374151" fontWeight="bold">פסיגים</text>
          <text x="360" y="45" fontSize="14" fill="#374151" fontWeight="bold">עלעלים</text>
          <line x1="300" y1="50" x2="325" y2="55" stroke="#374151" markerEnd="url(#arrow)"/>
          <line x1="360" y1="50" x2="350" y2="40" stroke="#374151" markerEnd="url(#arrow)"/>
        </g>

        {/* Scissors / Cut Line */}
        <g style={{ opacity: isCut ? 0 : 1, transition: 'opacity 0.5s' }}>
          <line x1="310" y1="30" x2="310" y2="130" stroke="#ef4444" strokeDasharray="5,5" strokeWidth="2"/>
          <text x="320" y="125" fill="#ef4444" fontSize="14" fontWeight="bold">אזור חיתוך</text>
        </g>
      </svg>
      
      <button 
        onClick={() => setIsCut(!isCut)} 
        className="px-6 py-2 bg-green-600 text-white rounded-full font-bold shadow hover:bg-green-700 transition"
      >
        {isCut ? 'שחזר נבט' : '✂️ בצע חיתוך להכנת ה"נבט"'}
      </button>
    </div>
  );
};

const RespirationTubeIllustration = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval;
    if (isSimulating && timer < 4) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000); // 1 real second = 1 sim minute for speed
    } else if (timer >= 4) {
      setIsSimulating(false);
    }
    return () => clearInterval(interval);
  }, [isSimulating, timer]);

  const startSimulation = () => {
    setIsSimulating(true);
    setTimer(0);
  };

  // Color transitions from pink/red (baseline) to yellow/orange (acidic due to CO2) ONLY for Tube A
  const indicatorColorA = timer >= 4 ? "#fcd34d" : timer >= 2 ? "#fbbf24" : "#fca5a5";
  const indicatorColorB = "#fca5a5"; // Tube B stays pink (control)

  return (
    <div className="my-6 text-center bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h4 className="font-bold text-gray-700 mb-4">איור 2: תהליך הנשימה (השוואה בין מבחנה א' לבקרה)</h4>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-4">
        <svg viewBox="0 0 450 350" className="w-full max-w-lg bg-white rounded shadow-sm border border-gray-200 p-2">
          <defs>
             <marker id="arrowLine3" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#374151" />
            </marker>
          </defs>
          
          {/* Water Bath Beaker */}
          <path d="M 30 50 L 30 330 Q 30 340, 40 340 L 410 340 Q 420 340, 420 330 L 420 50" fill="none" stroke="#4b5563" strokeWidth="3"/>
          <path d="M 30 80 Q 225 85, 420 80" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,4"/>
          <text x="40" y="70" fontSize="14" fill="#3b82f6" fontWeight="bold">מי אמבט (40°C)</text>
          
          {/* TUBE A (With Seedlings) */}
          <g transform="translate(100, 0)">
            <rect x="0" y="20" width="60" height="300" rx="30" fill="none" stroke="#9ca3af" strokeWidth="3"/>
            <path d="M -5 5 L 65 5 L 55 25 L 5 25 Z" fill="#6b7280"/> {/* Stopper */}
            
            {/* Indicator Liquid A */}
            <path d="M 2 280 L 58 280 L 58 290 Q 30 320, 2 290 Z" style={{ fill: indicatorColorA, transition: 'fill 1s ease-in-out' }} />
            
            {/* Plastic Fibers A */}
            <path d="M 5 275 Q 15 260, 25 275 T 45 260 T 55 275 T 35 270 T 15 270" fill="none" stroke="#374151" strokeWidth="2"/>
            
            {/* Seedlings */}
            <g transform="translate(10, 130)">
              <rect x="0" y="0" width="12" height="30" rx="4" fill="#22c55e" transform="rotate(15)"/>
              <rect x="15" y="10" width="10" height="25" rx="4" fill="#16a34a" transform="rotate(-20)"/>
              <rect x="25" y="-5" width="12" height="28" rx="4" fill="#4ade80" transform="rotate(10)"/>
              <rect x="5" y="30" width="14" height="35" rx="4" fill="#22c55e" transform="rotate(-15)"/>
              <rect x="20" y="40" width="12" height="30" rx="4" fill="#16a34a" transform="rotate(25)"/>
              <rect x="10" y="60" width="15" height="35" rx="4" fill="#4ade80" transform="rotate(-10)"/>
              <rect x="25" y="70" width="12" height="28" rx="4" fill="#22c55e" transform="rotate(15)"/>
              <rect x="5" y="90" width="14" height="40" rx="4" fill="#16a34a" transform="rotate(-5)"/>
            </g>

            {/* CO2 effect */}
            <g style={{ opacity: isSimulating ? 1 : 0, transition: 'opacity 0.5s' }}>
               <text x="25" y={isSimulating ? "250" : "200"} fill="#4b5563" fontSize="12" fontWeight="bold"
                     style={{ transition: 'y 2s linear', opacity: isSimulating ? 0.7 : 0 }}>CO₂</text>
            </g>
            
            <text x="0" y="-5" fontSize="16" fill="#1e40af" fontWeight="bold">מבחנה א'</text>
          </g>

          {/* TUBE B (Control - No Seedlings) */}
          <g transform="translate(250, 0)">
            <rect x="0" y="20" width="60" height="300" rx="30" fill="none" stroke="#9ca3af" strokeWidth="3"/>
            <path d="M -5 5 L 65 5 L 55 25 L 5 25 Z" fill="#6b7280"/> {/* Stopper */}
            
            {/* Indicator Liquid B */}
            <path d="M 2 280 L 58 280 L 58 290 Q 30 320, 2 290 Z" style={{ fill: indicatorColorB }} />
            
            {/* Plastic Fibers B */}
            <path d="M 5 275 Q 15 260, 25 275 T 45 260 T 55 275 T 35 270 T 15 270" fill="none" stroke="#374151" strokeWidth="2"/>
            
            <text x="-20" y="-5" fontSize="16" fill="#1e40af" fontWeight="bold">מבחנה ב' (בקרה)</text>
          </g>

          {/* Labels for the indicator */}
          <text x="210" y="325" fontSize="14" fill="#b91c1c" fontWeight="bold" textAnchor="middle">פנול אדום</text>
          <line x1="210" y1="315" x2="165" y2="300" stroke="#374151" markerEnd="url(#arrowLine3)"/>
          <line x1="210" y1="315" x2="275" y2="300" stroke="#374151" markerEnd="url(#arrowLine3)"/>

        </svg>

        <div className="flex flex-col gap-4">
          <div className="text-3xl font-mono bg-black text-green-400 p-4 rounded-lg shadow-inner">
            0{timer}:00 <span className="text-sm">דקות</span>
          </div>
          <button 
            onClick={startSimulation} 
            disabled={isSimulating || timer === 4}
            className={`px-6 py-3 text-white rounded-full font-bold shadow transition ${
              isSimulating ? 'bg-gray-400 cursor-not-allowed' : 
              timer === 4 ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {timer === 4 ? 'הניסוי הסתיים' : isSimulating ? 'ממתין 4 דקות...' : '⏱️ הפעל טיימר'}
          </button>
          {timer === 4 && (
            <button onClick={() => setTimer(0)} className="text-blue-600 underline text-sm">
              אפס ניסוי
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const GraphQ26 = () => (
  <div className="mt-6 bg-white p-4 rounded border border-gray-300 shadow-sm">
    <h5 className="text-center font-bold text-gray-700 mb-2">השפעת ריכוז תמיסת מלח על ריכוז CO₂ שנפלט</h5>
    <svg viewBox="0 0 400 250" className="w-full max-w-md mx-auto">
      {/* Axes */}
      <line x1="50" y1="200" x2="380" y2="200" stroke="black" strokeWidth="2"/>
      <line x1="50" y1="20" x2="50" y2="200" stroke="black" strokeWidth="2"/>
      {/* X Labels (0, 0.1, 0.2, 0.3) */}
      <text x="50" y="220" fontSize="12" textAnchor="middle">0</text>
      <text x="150" y="220" fontSize="12" textAnchor="middle">0.1</text>
      <text x="250" y="220" fontSize="12" textAnchor="middle">0.2</text>
      <text x="350" y="220" fontSize="12" textAnchor="middle">0.3</text>
      <text x="215" y="240" fontSize="14" textAnchor="middle" fontWeight="bold">ריכוז תמיסת מלח במצע (M)</text>
      {/* Y Labels (0, 3, 6, 9) */}
      <text x="40" y="200" fontSize="12" textAnchor="end" alignmentBaseline="middle">0</text>
      <text x="40" y="140" fontSize="12" textAnchor="end" alignmentBaseline="middle">3</text>
      <text x="40" y="80" fontSize="12" textAnchor="end" alignmentBaseline="middle">6</text>
      <text x="40" y="20" fontSize="12" textAnchor="end" alignmentBaseline="middle">9</text>
      <text x="15" y="110" fontSize="14" textAnchor="middle" transform="rotate(-90 15 110)" fontWeight="bold">ריכוז CO₂ (יח' יחסיות)</text>
      
      {/* Points & Trendline */}
      <polyline points="50,20 150,50 200,80 250,110 350,140" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4"/>
      <circle cx="50" cy="20" r="4" fill="#1e40af"/>
      <circle cx="150" cy="50" r="4" fill="#1e40af"/>
      <circle cx="200" cy="80" r="4" fill="#1e40af"/>
      <circle cx="250" cy="110" r="4" fill="#1e40af"/>
      <circle cx="350" cy="140" r="4" fill="#1e40af"/>
    </svg>
  </div>
);

const CatalaseIllustration = ({ step, onComplete }) => {
  const [phase, setPhase] = useState('idle'); // idle -> sinking -> floating -> done

  useEffect(() => {
    let timeout1, timeout2;
    if (phase === 'sinking') {
      // 1 second to sink to the bottom
      timeout1 = setTimeout(() => {
        setPhase('floating');
      }, 1000);
    } else if (phase === 'floating') {
      // 6 seconds max duration (tube 3 is the slowest)
      timeout2 = setTimeout(() => {
        setPhase('done');
        if (onComplete) onComplete();
      }, 6000);
    }
    
    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, [phase, onComplete]);

  const startExperiment = () => {
    setPhase('sinking');
  };

  const renderTube = (offsetX, label, durationStr) => {
    let diskCy = 25; // idle position (above the tube)
    let diskTransition = 'all 1s ease-in';
    let showBubbles = false;
    
    if (phase === 'sinking') {
      diskCy = 230; // bottom of tube
      diskTransition = 'all 1s ease-in';
    } else if (phase === 'floating' || phase === 'done') {
      diskCy = 120; // top of the liquid
      diskTransition = `all ${durationStr}s ease-out`;
      showBubbles = true;
    }

    return (
      <g transform={`translate(${offsetX}, 0)`}>
        {/* Test Tube */}
        <rect x="20" y="40" width="60" height="220" rx="30" fill="none" stroke="#9ca3af" strokeWidth="3"/>
        
        {/* H2O2 Liquid */}
        <path d="M 22 120 L 78 120 L 78 230 Q 50 260, 22 230 Z" fill="#cffafe" opacity="0.8"/>
        
        {/* Label */}
        <text x="50" y="290" fontSize="16" fill="#1e40af" fontWeight="bold" textAnchor="middle">{label}</text>
        
        {/* Bubbles */}
        <g style={{ opacity: showBubbles ? 1 : 0, transition: 'opacity 0.5s' }}>
          <circle cx="35" cy={diskCy + 10} r="3" fill="#3b82f6" className="bubble1" style={{ animationDelay: '0.1s' }}/>
          <circle cx="60" cy={diskCy + 5} r="4" fill="#3b82f6" className="bubble2" style={{ animationDelay: '0.3s' }}/>
          <circle cx="45" cy={diskCy + 15} r="2" fill="#3b82f6" className="bubble1" style={{ animationDelay: '0.5s' }}/>
          <circle cx="55" cy={diskCy + 10} r="5" fill="#3b82f6" className="bubble2" style={{ animationDelay: '0.2s' }}/>
          <circle cx="40" cy={diskCy + 8} r="3" fill="#3b82f6" className="bubble1" style={{ animationDelay: '0.7s' }}/>
        </g>

        {/* Floating Disk */}
        <ellipse cx="50" cy={diskCy} rx="20" ry="8" fill="#f8fafc" stroke="#475569" strokeWidth="2" style={{ transition: diskTransition }} />
      </g>
    );
  };

  return (
    <div className="text-center bg-white p-2 rounded-lg h-full border border-gray-200">
      <div className="flex flex-col items-center justify-center gap-4 h-full">
        <svg viewBox="0 0 380 320" className="w-full max-w-sm bg-white rounded shadow-sm border border-gray-200 p-2">
          <defs>
            <style>
              {`
                @keyframes floatUp1 { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-40px); opacity: 0; } }
                @keyframes floatUp2 { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-60px); opacity: 0; } }
                .bubble1 { animation: floatUp1 1.5s infinite linear; }
                .bubble2 { animation: floatUp2 2s infinite linear; }
              `}
            </style>
          </defs>
          
          {/* Render the 3 tubes with different float transition times */}
          {renderTube(10, 'מים (1)', 2)}         {/* Fast */}
          {renderTube(140, 'מהולה (2)', 4)}      {/* Medium */}
          {renderTube(270, 'מרוכזת (3)', 6)}     {/* Slow */}
        </svg>

        <div className="flex flex-col gap-2 text-center w-full max-w-xs mt-2">
          <button 
            onClick={startExperiment} 
            disabled={phase !== 'idle' || step >= 3}
            className={`px-4 py-3 text-white rounded-full font-bold shadow transition ${
              phase !== 'idle' || step >= 3 ? 'bg-gray-400 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700'
            }`}
          >
            {step >= 3 ? 'הניסוי הושלם במלואו!' :
             phase === 'sinking' ? 'הדסקיות שוקעות...' : 
             phase === 'floating' ? 'בועות חמצן מציפות את הדסקיות...' : 
             phase === 'done' ? 'המדידה הסתיימה!' : `⬇️ הפעל מדידה מספר ${step + 1}`}
          </button>
          
          {phase === 'done' && step < 3 && (
            <button onClick={() => setPhase('idle')} className="text-purple-700 font-bold underline text-sm mt-2">
              הכן מבחנות למדידה {step + 1}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Application ---

export default function App() {
  // State for tracking the steps (0, 1, 2, 3)
  const [measurementStep, setMeasurementStep] = useState(0);
  const [avg1, setAvg1] = useState("");
  const [avg2, setAvg2] = useState("");
  const [avg3, setAvg3] = useState("");
  const [avgStatus, setAvgStatus] = useState(null); // null, 'success', 'error'
  const [showAvgAnswer, setShowAvgAnswer] = useState(false);

  const checkAverages = () => {
    const a1 = parseInt(avg1);
    const a2 = parseInt(avg2);
    const a3 = parseInt(avg3);

    if (a1 === 32 && a2 === 93 && a3 === 151) {
      setAvgStatus('success');
    } else {
      setAvgStatus('error');
    }
  };

  const getStatusText = () => {
    switch(measurementStep) {
      case 0: return "הפעילו את מדידה מספר 1 באמצעות הכפתור באיור.";
      case 1: return "מדידה 1 הושלמה! עברו למדידה מספר 2.";
      case 2: return "מדידה 2 הושלמה! עברו למדידה מספר 3 האחרונה.";
      case 3: return "הניסוי הושלם במלואו! כל התוצאות מופיעות בטבלה. כעת עליכם לחשב את הממוצעים ולהזין בתיבות הריקות.";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900" dir="rtl">
      {/* Header */}
      <header className="bg-blue-800 text-white py-8 shadow-lg text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">מעבדה וירטואלית בביולוגיה</h1>
        <h2 className="text-xl md:text-2xl opacity-90">מבוסס על בגרות קיץ תשע"ו (2016) - בעיה 3</h2>
        <p className="mt-4 max-w-2xl mx-auto text-blue-100">
          ברוכים הבאים למעבדה הווירטואלית. קבוצת תלמידים ביצעה את הניסויים המתוארים מטה, 
          ואתם נדרשים לנתח את התוצאות שלהם, לחשב נתונים ולהסיק מסקנות.
        </p>
      </header>

      <main className="max-w-5xl mx-auto p-4 py-8">
        
        {/* Intro */}
        <Card>
          <h3 className="text-2xl font-bold text-blue-800 mb-4 border-b pb-2">רקע לניסוי</h3>
          <p className="mb-2">
            עקב גידול באוכלוסיית בני האדם בעולם נוצר צורך להרחיב את שטחי החקלאות שמגדלים בהם צמחים למאכל. 
            מחסור במים "מתוקים" (שריכוז המלחים בהם נמוך) הניע חוקרים לבדוק את האפשרות להשקות שטחים 
            אלה במים מליחים (שריכוז המלח בהם גבוה יחסית) או לגדל צמחים בקרקעות מלוחות.
          </p>
          <p className="font-bold text-gray-700 mt-4">
            במעבדה זו נבדוק את ההשפעה של ריכוזי מלח על תהליכים שונים בנבטי לוביה.
          </p>
        </Card>

        {/* Section 1: Pre-treatment */}
        <Card>
          <h3 className="text-2xl font-bold text-blue-800 mb-4 border-b pb-2">טיפול מוקדם: הכנת הנבטים</h3>
          <p className="mb-3">כדי להתחיל בניסוי, ביצענו את הפעולות הבאות:</p>
          <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700">
            <li>לקחנו תמיסת מלח (NaCl) בריכוז 1M ומים מזוקקים.</li>
            <li>הכנו 3 כוסות: כוס <strong>"מים"</strong> (20 מ"ל מים), כוס <strong>"תמיסת מלח מהולה"</strong> (10 מ"ל מים + 10 מ"ל תמיסת 1M), וכוס <strong>"תמיסת מלח מרוכזת"</strong> (20 מ"ל מתמיסת ה-1M).</li>
            <li>לקחנו נבטי לוביה, הסרנו מהם את הפסיגים והעלעלים, כך שנשארנו רק עם השורשון והתת-פסיג (חלק זה ייקרא מעתה "נבט").</li>
            <li>שברנו את הנבטים ל-2-3 חלקים והשרינו קבוצת נבטים שווה בכל אחת מ-3 הכוסות למשך כחצי שעה.</li>
          </ul>
          
          <SeedlingIllustration />
        </Card>

        {/* Part A */}
        <Card>
          <h3 className="text-2xl font-bold text-blue-800 mb-4 border-b pb-2">חלק א' - בדיקת תהליך הנשימה בנבטי לוביה</h3>
          <p className="mb-4">
            בזמן שהנבטים הושרו בתמיסות המלח, רצינו לוודא שאכן מתרחש תהליך נשימה בנבטים. 
            <br/>הכנו אמבט מים בטמפרטורה של 40°C-45°C. 
            לקחנו שתי מבחנות (א' ו-ב') ושמנו בכל אחת מהן 1 מ"ל מים וטיפה של האינדיקטור <strong>פנול אדום</strong>. צבע הנוזל היה ורוד-אדום.
          </p>

          <div className="bg-yellow-50 p-4 rounded mb-4 border border-yellow-200 text-sm text-yellow-800">
            <strong>לידיעתך:</strong> פנול אדום הוא אינדיקטור שבסביבה בסיסית צבעו ורוד-אדום, ובסביבה חומצית צבעו כתום-צהוב. פחמן דו חמצני (CO₂) מגיב עם המים שבתמיסה ויוצר סביבה חומצית.
          </div>

          <p className="mb-4">
            דחפנו סיבי פלסטיק למבחנות כדי ליצור חציצה. 
            למבחנה א' הכנסנו קבוצת נבטים (שנחו על סיבי הפלסטיק מעל הנוזל). 
            מבחנה ב' נשארה ללא נבטים (כבקרה).
            הכנסנו את שתי המבחנות לאמבט המים, ולאחר 4 דקות הוצאנו וטלטלנו אותן.
          </p>

          <RespirationTubeIllustration />

          <QuestionBox 
            qNum="25. א" 
            question="על סמך הבנתך את התהליך ולאחר שצפית באנימציה, ציין מה צפוי להיות צבע הנוזל בכל אחת מן המבחנות בסיום ה-4 דקות."
            answer="במבחנה א' (בנוכחות הנבטים): צבע הנוזל יהיה כתום/צהוב.
במבחנה ב' (ללא נבטים - בקרה): צבע הנוזל יישאר אדום/ורוד."
          />

          <QuestionBox 
            qNum="25. ב" 
            question="היעזר בקטע 'לידיעתך' והסבר את התוצאה שהתקבלה בכל אחת מן המבחנות."
            answer="בנבטים שבמבחנה א' מתרחש תהליך נשימה תאית, ולכן נפלט CO₂. הגז מגיב עם המים ויוצר סביבה חומצית, ובעקבות כך צבע האינדיקטור משתנה לכתום-צהוב.
במבחנה ב' (ללא נבטים) אין תהליך נשימה תאית ואין פליטת CO₂, ולכן אין שינוי ברמת החומציות והצבע נשאר ורוד-אדום."
          />
        </Card>

        {/* Part B */}
        <Card>
          <h3 className="text-2xl font-bold text-blue-800 mb-4 border-b pb-2">חלק ב' - ניתוח תוצאות ניסוי של חוקרים</h3>
          <p className="mb-4">
            לפני שנמשיך לנתח את הניסוי שלנו, בואו נתבונן בניסוי שערכו חוקרים מקצועיים. 
            הם בדקו את השפעת ריכוז המלח (NaCl) במצע ההנבטה על תהליך הנשימה בנבטים.
            לאחר 3 ימים הם בדקו את כמות ה-CO₂ שנפלטה. להלן התוצאות:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full bg-white border border-gray-300 text-center">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-4 border-b">ריכוז תמיסת המלח במצע (M)</th>
                  <th className="py-2 px-4 border-b">ריכוז CO₂ (יחידות יחסיות)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="py-2 px-4 border-b">0</td><td className="py-2 px-4 border-b">9</td></tr>
                <tr><td className="py-2 px-4 border-b">0.1</td><td className="py-2 px-4 border-b">7.5</td></tr>
                <tr><td className="py-2 px-4 border-b">0.15</td><td className="py-2 px-4 border-b">6</td></tr>
                <tr><td className="py-2 px-4 border-b">0.2</td><td className="py-2 px-4 border-b">4.5</td></tr>
                <tr><td className="py-2 px-4 border-b">0.3</td><td className="py-2 px-4 border-b">3</td></tr>
              </tbody>
            </table>
          </div>

          <QuestionBox 
            qNum="26" 
            question="אילו נדרשת להציג את התוצאות בדרך גרפית, באיזה סוג גרף היית בוחר/ת? תאר/י כיצד ייראה הגרף."
            answer="הגרף המתאים הוא גרף רציף (פיזור/קווי) כיוון שהמשתנה הבלתי תלוי (ריכוז תמיסת מלח) הוא רציף, ויש משמעות (ויש ערך) למדידות ביניים.
- ציר X: ריכוז תמיסת המלח במצע (M).
- ציר Y: ריכוז CO₂ (יחידות יחסיות).
- מגמה: קו יורד בצורה לינארית, מ-(0, 9) בנקודת ההתחלה ועד ל-(0.3, 3) בסוף."
            solutionComponent={<GraphQ26 />}
          />

          <QuestionBox 
            qNum="27" 
            question="תאר/י את התוצאות, והצע/י הסבר אפשרי אחד פיזיולוגי לתוצאות אלו."
            answer="תיאור התוצאות: ככל שריכוז המלח בתמיסה גבוה יותר, כך כמות/קצב פליטת ה-CO₂ מהנבטים קטנה יותר (קצב נשימה איטי יותר).

הסבר אפשרי (אחד מאלה):
1. ריכוז מלח גבוה גורם ליציאת מים מהתאים באוסמוזה, דבר הפוגע בפעילות התקינה של האנזימים בתא, ולכן קצב הנשימה יורד.
2. ריכוז מלח גבוה פוגע במבנה המרחבי של אנזימי הנשימה (דנטורציה/שינוי מבני), פעילותם יורדת ולכן נפלט פחות CO₂."
          />

          <QuestionBox 
            qNum="28" 
            question="אם ישקו את הנבטים בתמיסת מלח שריכוזה 0.4M, מה צפויה להיות כמות ה-CO₂ שתיפלט? נמק/י על פי המגמה בנתונים."
            answer="כמות ה-CO₂ צפויה להיות נמוכה מ-3 יחידות יחסיות.
נימוק: ניתן לראות מגמת ירידה ברורה ככל שריכוז המלח עולה. מכיוון שבריכוז 0.3M הכמות הייתה 3 יחידות, הגיוני שהמגמה תימשך ובריכוז 0.4M התוצאה תהיה נמוכה מ-3."
          />
        </Card>

        {/* Part C */}
        <Card>
          <h3 className="text-2xl font-bold text-blue-800 mb-4 border-b pb-2">חלק ג' - השפעת המליחות על האנזים קטלאז</h3>
          <p className="mb-4">
            כעת חזרנו לנבטים שלנו שהושרו 30 דקות ב-3 התמיסות.
            הכנו מיצוי מכל אחת מקבוצות הנבטים על ידי כתישתם במכתש ועלי וסינון הנוזל.
            כך קיבלנו 3 מבחנות מיצוי: <strong>"מים", "תמיסה מהולה", "תמיסה מרוכזת"</strong>.
          </p>

          <div className="bg-yellow-50 p-4 rounded mb-4 border border-yellow-200 text-sm text-yellow-800">
            <strong>לידיעתך:</strong> מי חמצן (H₂O₂) הם תוצר לוואי רעיל של הנשימה התאית. 
            בתאים מצוי האנזים <strong>קטלאז</strong> המפרק אותם למים וחמצן (O₂). 
            כאשר החמצן משתחרר בנוזל, נוצרות בועות שיכולות לגרום לדסקית נייר לצוף.
          </div>

          <p className="mb-4">
            הכנו 3 מבחנות המכילות מי חמצן. לקחנו דסקיות נייר, טבלנו כל דסקית במיצוי המתאים, וזרקנו למבחנות. 
            מדדנו את הזמן מרגע טבילת הדסקית ועד שהיא צפה על פני הנוזל. כדי למנוע שגיאות מקריות, נחזור על הניסוי <strong>3 פעמים</strong>.
          </p>

          <h4 className="font-bold text-lg mb-3">משימת חישוב (שאלה 29):</h4>
          <p className="mb-4 text-blue-700 font-medium">
            הפעילו את האנימציה 3 פעמים (פעם אחת עבור כל מדידה). צפו כיצד הטבלה משמאל מתמלאת בהדרגה לאחר כל מדידה.
          </p>

          {/* SIDE BY SIDE LAYOUT: Animation and Table */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 mb-8 p-4 bg-gray-50 rounded-xl border border-gray-200">
            
            {/* Left side: Animation */}
            <div className="w-full lg:w-5/12">
              <CatalaseIllustration step={measurementStep} onComplete={() => setMeasurementStep(s => s + 1)} />
            </div>

            {/* Right side: Table */}
            <div className="w-full lg:w-7/12 bg-blue-50 p-6 rounded-lg border border-blue-200 shadow-inner h-full flex flex-col justify-center">
              <div className="text-center font-bold text-gray-700 mb-4 h-12 flex items-center justify-center bg-white rounded shadow-sm border border-blue-100">
                {getStatusText()}
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-center bg-white border border-gray-300">
                  <thead className="bg-blue-100">
                    <tr>
                      <th className="py-3 px-2 border">מבחנה (מיצוי)</th>
                      <th className="py-3 px-2 border">מדידה 1<br/><span className="text-xs text-gray-500 font-normal">(שניות)</span></th>
                      <th className="py-3 px-2 border">מדידה 2<br/><span className="text-xs text-gray-500 font-normal">(שניות)</span></th>
                      <th className="py-3 px-2 border">מדידה 3<br/><span className="text-xs text-gray-500 font-normal">(שניות)</span></th>
                      <th className="py-3 px-2 border bg-blue-200">ממוצע<br/><span className="text-xs text-gray-500 font-normal">(חישוב שלכם)</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-3 px-2 border font-bold">1 (מים)</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 1 ? 32 : "-"}</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 2 ? 26 : "-"}</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 3 ? 39 : "-"}</td>
                      <td className="py-2 px-2 border bg-blue-50 relative">
                        <div className={`absolute inset-0 bg-gray-200/50 transition-opacity duration-300 ${measurementStep === 3 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}></div>
                        <input 
                          type="number" 
                          value={avg1} 
                          onChange={(e) => setAvg1(e.target.value)}
                          className="w-16 p-1 border rounded text-center focus:ring-2 focus:ring-blue-400"
                          placeholder="?"
                          disabled={measurementStep < 3}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 border font-bold">2 (מהולה)</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 1 ? 88 : "-"}</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 2 ? 100 : "-"}</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 3 ? 92 : "-"}</td>
                      <td className="py-2 px-2 border bg-blue-50 relative">
                        <div className={`absolute inset-0 bg-gray-200/50 transition-opacity duration-300 ${measurementStep === 3 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}></div>
                        <input 
                          type="number" 
                          value={avg2} 
                          onChange={(e) => setAvg2(e.target.value)}
                          className="w-16 p-1 border rounded text-center focus:ring-2 focus:ring-blue-400"
                          placeholder="?"
                          disabled={measurementStep < 3}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 border font-bold">3 (מרוכזת)</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 1 ? 150 : "-"}</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 2 ? 139 : "-"}</td>
                      <td className="py-3 px-2 border font-mono text-lg">{measurementStep >= 3 ? 165 : "-"}</td>
                      <td className="py-2 px-2 border bg-blue-50 relative">
                        <div className={`absolute inset-0 bg-gray-200/50 transition-opacity duration-300 ${measurementStep === 3 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}></div>
                        <input 
                          type="number" 
                          value={avg3} 
                          onChange={(e) => setAvg3(e.target.value)}
                          className="w-16 p-1 border rounded text-center focus:ring-2 focus:ring-blue-400"
                          placeholder="?"
                          disabled={measurementStep < 3}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Action buttons shown only when experiment is complete */}
              <div className={`mt-6 flex flex-wrap gap-4 items-center justify-center transition-all duration-700 overflow-hidden ${measurementStep === 3 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <button 
                  onClick={checkAverages}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded shadow"
                >
                  בדוק ממוצעים
                </button>
                
                {avgStatus === 'success' && (
                  <span className="text-green-700 font-bold bg-green-100 px-3 py-1 rounded">כל הכבוד! (32, 93, 151)</span>
                )}
                {avgStatus === 'error' && (
                  <span className="text-red-700 font-bold bg-red-100 px-3 py-1 rounded">יש טעות בחישוב, נסו שוב.</span>
                )}
                
                <button 
                  onClick={() => setShowAvgAnswer(true)}
                  className="text-gray-500 underline text-sm mt-2 w-full text-center"
                >
                  הראה לי את התשובות הסופיות
                </button>
              </div>

              {showAvgAnswer && measurementStep === 3 && (
                <div className="mt-4 text-center text-blue-800 font-bold bg-blue-100 p-2 rounded animate-fade-in">
                  תשובות ממוצעים: מבחנה 1 = 32 | מבחנה 2 = 93 | מבחנה 3 = 151
                </div>
              )}
            </div>
          </div>

          <QuestionBox 
            qNum="30" 
            question="חשב/י את הריכוז של תמיסת המלח המהולה שהכנו בכוס 'תמיסת מלח מהולה' בטיפול המוקדם (10 מ'ל מים + 10 מ'ל תמיסת 1M)."
            answer="הריכוז הוא 0.5M.
הסבר: לקחנו 10 מ'ל של תמיסת מלח בריכוז 1M והוספנו לה 10 מ'ל מים. נפח התמיסה הוכפל פי 2, ולכן הריכוז ירד למחצית."
          />

          <QuestionBox 
            qNum="32+33" 
            question="מהו המשתנה הבלתי תלוי ומהו המשתנה התלוי (כולל דרך המדידה) בניסוי זה של הקטלאז? מהי המסקנה מהניסוי?"
            answer="משתנה בלתי תלוי: ריכוז תמיסת המלח (ההשריה).
משתנה תלוי: קצב פעילות האנזים קטלאז. הדרך שבה מדדנו זאת הייתה משך הזמן עד לציפת הדסקית (ככל שהזמן קצר יותר, האנזים פעיל יותר).
מסקנה: ככל שריכוז תמיסת המלח גבוה יותר, כך קצב פעילות האנזים קטלאז בנבטים נמוך יותר (לוקח לדסקית יותר זמן לצוף)."
          />

          <QuestionBox 
            qNum="34" 
            question="מה היתרון בעריכת 3 חזרות (מדידות) בכל מיצוי במקום להסתפק במדידה אחת?"
            answer="1. לוודא שהתוצאה אינה מקרית.
2. להקטין את השפעתה של שגיאת מדידה או תוצאה חריגה מקומית.
3. חישוב הממוצע מייצג את התוצאות באופן מהימן יותר."
          />

          <QuestionBox 
            qNum="35" 
            question="כיצד תוצאות הניסוי שלנו (פגיעה בפעילות קטלאז ככל שהמליחות עולה) מסייעות להסביר את תוצאות הניסוי של החוקרים מחלק ב' (ירידה בקצב הנשימה התאית ככל שהמליחות עולה)?"
            answer="על פי הניסוי שלנו, בריכוזי מלח גבוהים פעילות הקטלאז יורדת. כתוצאה מכך, מי החמצן (שהם תוצר לוואי של תהליך הנשימה) מתפרקים פחות ומצטברים בתא. 
מי החמצן רעילים ופוגעים בתהליכי הנשימה התאית (ולאנזימי הנשימה), מה שמסביר מדוע החוקרים ראו ירידה בקצב הנשימה ובפליטת ה-CO₂ כאשר המליחות עלתה.
(הסבר נוסף שמתקבל: מלח בריכוז גבוה גורם לפגיעה כללית באנזימים שונים, ביניהם קטלאז וכן גם אנזימי הנשימה)."
          />

          <QuestionBox 
            qNum="36" 
            question="צמחים מסוימים הגדלים בקרקע מלוחה מייצרים תרכובות אורגניות מסיסות שאוגרות בתאים. כיצד זה עוזר להם לשרוד?"
            answer="כאשר הצמח מייצר ואוגר תרכובות אורגניות מסיסות בתאים, הוא מעלה את ריכוז המומסים בתוך תאי השורש, כך שיהיה גבוה מריכוז המלח בקרקע. 
פעולה זו מקטינה או הופכת את מפל הריכוזים, וכך מים יכולים להמשיך להיכנס מהקרקע לשורש בתהליך אוסמוזה, והצמח לא מאבד מים לסביבה (נמנעת פלסמוליזה)."
          />

        </Card>
      </main>
    </div>
  );
}
