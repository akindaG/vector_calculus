import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  PenTool, 
  CheckCircle, 
  XCircle, 
  ChevronDown, 
  ChevronUp, 
  Calculator, 
  Activity, 
  Globe, 
  Box, 
  Clock, 
  Award, 
  ArrowRight,
  Menu,
  X,
  Sigma,
  Layers,
  Compass
} from 'lucide-react';

// --- Types ---

type Option = {
  id: string;
  text: string;
};

type Question = {
  id: number;
  question: string;
  options: Option[];
  correctId: string;
  explanation: string;
};

type EssayQuestion = {
  id: number;
  title: string;
  problem: React.ReactNode;
  solution: React.ReactNode;
};

// --- Data based on Lectures 1-5 ---

const mcqData: Question[] = [
  {
    id: 1,
    question: "The level surfaces of the scalar field φ(x,y,z) = x² + y² + z² are:",
    options: [
      { id: "A", text: "Planes" },
      { id: "B", text: "Cylinders" },
      { id: "C", text: "Spheres" },
      { id: "D", text: "Paraboloids" }
    ],
    correctId: "C",
    explanation: "x² + y² + z² = c describes a sphere with radius √c centered at the origin (Lecture 1)."
  },
  {
    id: 2,
    question: "Which of the following defines a Solenoidal vector field?",
    options: [
      { id: "A", text: "∇ ⋅ F = 0" },
      { id: "B", text: "∇ × F = 0" },
      { id: "C", text: "∇F = 0" },
      { id: "D", text: "F = 0" }
    ],
    correctId: "A",
    explanation: "A vector field is Solenoidal if its divergence is zero (∇ ⋅ F = 0). Irrotational means Curl is zero (Lecture 2/4)."
  },
  {
    id: 3,
    question: "In Spherical Polar Coordinates (r, θ, φ), what are the scale factors (h₁, h₂, h₃)?",
    options: [
      { id: "A", text: "(1, r, 1)" },
      { id: "B", text: "(1, r, r)" },
      { id: "C", text: "(1, r, r sinθ)" },
      { id: "D", text: "(r, r sinθ, 1)" }
    ],
    correctId: "C",
    explanation: "The metric is ds² = dr² + r²dθ² + r²sin²θ dφ². Thus h₁=1, h₂=r, h₃=r sinθ (Lecture 3)."
  },
  {
    id: 4,
    question: "The directional derivative of φ in the direction of vector a is given by:",
    options: [
      { id: "A", text: "∇φ ⋅ a" },
      { id: "B", text: "∇φ × a" },
      { id: "C", text: "∇φ ⋅ (a / |a|)" },
      { id: "D", text: "|∇φ| |a|" }
    ],
    correctId: "C",
    explanation: "You MUST normalize the direction vector. D_u φ = ∇φ ⋅ u where u is the unit vector (Lecture 2)."
  },
  {
    id: 5,
    question: "The differential equation for the field lines of A = a i + b j + c k is:",
    options: [
      { id: "A", text: "a dx + b dy + c dz = 0" },
      { id: "B", text: "dx/a = dy/b = dz/c" },
      { id: "C", text: "a/dx = b/dy = c/dz" },
      { id: "D", text: "dx dy dz = a b c" }
    ],
    correctId: "B",
    explanation: "Field lines are tangent to A, so dr is parallel to A, implying their components are proportional (Lecture 2)."
  },
  {
    id: 6,
    question: "In general curvilinear coordinates, the expression 1/(h₁h₂h₃) appears in the formula for:",
    options: [
      { id: "A", text: "Gradient only" },
      { id: "B", text: "Divergence and Curl" },
      { id: "C", text: "Gradient and Divergence" },
      { id: "D", text: "None of the above" }
    ],
    correctId: "B",
    explanation: "The factor 1/(h₁h₂h₃) scales the determinant for Curl and the partials for Divergence (Lecture 4)."
  },
  {
    id: 7,
    question: "The volume element dV in Cylindrical Polar Coordinates is:",
    options: [
      { id: "A", text: "dr dθ dz" },
      { id: "B", text: "r dr dθ dz" },
      { id: "C", text: "r² dr dθ dz" },
      { id: "D", text: "sinθ dr dθ dz" }
    ],
    correctId: "B",
    explanation: "dV = h₁h₂h₃ du dv dw. For cylindrical, h₁=1, h₂=r, h₃=1, so dV = r dr dθ dz (Lecture 5)."
  },
  {
    id: 8,
    question: "The equation of the tangent plane to the surface φ(x,y,z) = c at point P(r₀) is:",
    options: [
      { id: "A", text: "∇φ ⋅ (r - r₀) = 0" },
      { id: "B", text: "∇φ × (r - r₀) = 0" },
      { id: "C", text: "∇φ ⋅ r = 0" },
      { id: "D", text: "φ(r) - φ(r₀) = 0" }
    ],
    correctId: "A",
    explanation: "The gradient is normal to the surface. Any vector in the tangent plane (r-r₀) must be perpendicular to the normal (Lecture 2)."
  },
  {
    id: 9,
    question: "Green's Theorem relates a line integral along a closed curve C to:",
    options: [
      { id: "A", text: "A volume integral" },
      { id: "B", text: "A double integral over the plane region R enclosed by C" },
      { id: "C", text: "A surface integral over a sphere" },
      { id: "D", text: "The gradient at the center" }
    ],
    correctId: "B",
    explanation: "Green's theorem connects ∮(Pdx+Qdy) to ∬(∂Q/∂x - ∂P/∂y)dA over the enclosed 2D region (Lecture 5)."
  },
  {
    id: 10,
    question: "If ∇φ is perpendicular to a vector v, then the directional derivative in direction v is:",
    options: [
      { id: "A", text: "Maximum" },
      { id: "B", text: "Minimum" },
      { id: "C", text: "Zero" },
      { id: "D", text: "Infinite" }
    ],
    correctId: "C",
    explanation: "D_v φ = ∇φ ⋅ v. If they are perpendicular, the dot product is zero (Lecture 2)."
  }
];

const essayData: EssayQuestion[] = [
  {
    id: 1,
    title: "Gradients & Geometry (Lecture 2)",
    problem: (
      <div className="space-y-2 text-slate-700">
        <p>Consider the scalar field <strong>φ(x,y,z) = xz² - y sin(z)</strong>.</p>
        <ol className="list-decimal list-inside space-y-2 ml-1">
          <li>Find the gradient vector <strong>∇φ</strong> at the point <strong>P(2, -1, π/2)</strong>.</li>
          <li>Determine the directional derivative of φ at P in the direction of the vector <strong>a = i + 2j - 2k</strong>.</li>
          <li>Find the equation of the <strong>tangent plane</strong> to the level surface φ(x,y,z) = c passing through P.</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-3 text-sm">
        <div className="bg-white p-3 rounded border border-slate-100">
          <strong className="text-indigo-700 block mb-1">Part (a): Gradient</strong>
          <p>Compute partials:</p>
          <ul className="list-disc list-inside ml-2 text-slate-600 mb-2">
            <li>∂φ/∂x = z²</li>
            <li>∂φ/∂y = -sin(z)</li>
            <li>∂φ/∂z = 2xz - y cos(z)</li>
          </ul>
          <p className="mb-1">Evaluate at P(2, -1, π/2):</p>
          <div className="font-mono bg-slate-50 p-2 rounded text-slate-800">
            ∇φ = (π/2)² i - sin(π/2) j + [2(2)(π/2) - (-1)cos(π/2)] k <br/>
            ∇φ = (π²/4) i - j + 2π k
          </div>
        </div>
        <div className="bg-white p-3 rounded border border-slate-100">
          <strong className="text-indigo-700 block mb-1">Part (b): Directional Derivative</strong>
          <p>Direction vector <strong>a = i + 2j - 2k</strong>.</p>
          <p>Magnitude |a| = √(1 + 4 + 4) = 3.</p>
          <p>Unit vector <strong>u = (1/3)(i + 2j - 2k)</strong>.</p>
          <div className="font-mono bg-slate-50 p-2 rounded text-slate-800 mt-1">
            D_u φ = ∇φ ⋅ u <br/>
            = (1/3) [ (π²/4)(1) + (-1)(2) + (2π)(-2) ] <br/>
            = (1/3) [ π²/4 - 2 - 4π ]
          </div>
        </div>
        <div className="bg-white p-3 rounded border border-slate-100">
          <strong className="text-indigo-700 block mb-1">Part (c): Tangent Plane</strong>
          <p>Formula: ∇φ ⋅ (r - r_p) = 0</p>
          <div className="font-mono bg-slate-50 p-2 rounded text-slate-800 mt-1">
            (π²/4)(x - 2) - 1(y + 1) + 2π(z - π/2) = 0
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "Curvilinear & Green's (Lecture 4/5)",
    problem: (
      <div className="space-y-2 text-slate-700">
        <p><strong>Part A:</strong> A 2D coordinate system is defined by <strong>x = u² - v²</strong> and <strong>y = 2uv</strong>. Show that the scale factors are h_u = h_v = 2√(u² + v²).</p>
        <p><strong>Part B:</strong> Verify Green's Theorem for the integral <strong>∮ (3y dx + 2x dy)</strong> over the unit square with vertices (0,0), (1,0), (1,1), (0,1).</p>
      </div>
    ),
    solution: (
      <div className="space-y-3 text-sm">
        <div className="bg-white p-3 rounded border border-slate-100">
          <strong className="text-indigo-700 block mb-1">Part A: Scale Factors</strong>
          <p>Position vector r = (u² - v²)i + 2uv j</p>
          <ul className="list-disc list-inside ml-2 text-slate-600">
            <li>∂r/∂u = 2u i + 2v j → |∂r/∂u| = √(4u² + 4v²) = 2√(u² + v²)</li>
            <li>∂r/∂v = -2v i + 2u j → |∂r/∂v| = √(4v² + 4u²) = 2√(u² + v²)</li>
          </ul>
        </div>
        <div className="bg-white p-3 rounded border border-slate-100">
          <strong className="text-indigo-700 block mb-1">Part B: Green's Theorem</strong>
          <p><strong>LHS (Line Integral):</strong></p>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
             <span>Path 1 (y=0): ∫0 dx = 0</span>
             <span>Path 2 (x=1): ∫2 dy = 2</span>
             <span>Path 3 (y=1): ∫3 dx = -3</span>
             <span>Path 4 (x=0): ∫0 dy = 0</span>
          </div>
          <p>Total Line Integral = -1</p>
          <p className="mt-2"><strong>RHS (Double Integral):</strong></p>
          <p>∂Q/∂x - ∂P/∂y = 2 - 3 = -1.</p>
          <p>Area Integral = ∬ (-1) dA = -1 × (Area of Square) = -1.</p>
          <p className="font-bold text-green-600 mt-1">LHS = RHS. Verified.</p>
        </div>
      </div>
    )
  }
];

// --- Components ---

const FormulaCard = ({ title, latex, note }: { title: string, latex: string, note?: string }) => (
  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 my-2">
    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">{title}</p>
    <div className="font-mono text-lg text-slate-800 text-center py-2 bg-white rounded shadow-sm border border-slate-100">
      {latex}
    </div>
    {note && <p className="text-xs text-slate-500 mt-2 italic border-t pt-2 border-slate-100">{note}</p>}
  </div>
);

const LectureModule = ({ title, subtitle, icon: Icon, children, color }: any) => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-100 p-6 mb-6 hover:shadow-md transition-all duration-300 group">
    <div className="flex items-start gap-4 mb-4">
      <div className={`p-3 rounded-xl ${color} text-white shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
      <div>
        <h3 className="font-bold text-xl text-slate-800">{title}</h3>
        <p className="text-sm text-slate-500 font-medium">{subtitle}</p>
      </div>
    </div>
    <div className="text-slate-600 leading-relaxed space-y-4">
      {children}
    </div>
  </div>
);

const Timer = ({ duration, onTimeUp }: { duration: number, onTimeUp: () => void }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const timerId = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timerId);
  }, [timeLeft, onTimeUp]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className={`flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 rounded-lg ${timeLeft < 300 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-700'}`}>
      <Clock size={20} />
      {mins}:{secs.toString().padStart(2, '0')}
    </div>
  );
};

export default function VectorCalculusApp() {
  const [activeTab, setActiveTab] = useState<'study' | 'quiz'>('study');
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: string}>({});
  const [showMenu, setShowMenu] = useState(false);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setQuizFinished(false);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleFinishQuiz = () => {
    setQuizFinished(true);
    setQuizStarted(false);
  };

  const calculateScore = () => {
    let score = 0;
    mcqData.forEach(q => {
      if (answers[q.id] === q.correctId) score++;
    });
    return score;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 flex flex-col md:flex-row">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <Calculator size={18} />
          </div>
          <span className="font-bold text-lg">MAT 1071</span>
        </div>
        <button onClick={() => setShowMenu(!showMenu)} className="p-2 bg-slate-100 rounded">
          {showMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform ${showMenu ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Calculator size={24} />
            </div>
            <div>
              <h1 className="font-bold text-xl leading-none text-slate-800">MAT 1071</h1>
              <p className="text-xs text-slate-500 font-bold mt-1 tracking-wide">EXAM PREP</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => { setActiveTab('study'); setShowMenu(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'study' ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <BookOpen size={20} />
              Study Modules
            </button>
            <button 
              onClick={() => { setActiveTab('quiz'); setShowMenu(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'quiz' ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <PenTool size={20} />
              Mock Exam
            </button>
          </nav>

          <div className="mt-8 p-4 bg-orange-50 rounded-xl border border-orange-100">
            <h4 className="font-bold text-orange-800 text-sm mb-1">Exam Alert</h4>
            <p className="text-xs text-orange-700 mb-2">Dec 15th, 2025</p>
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-800 bg-white/50 p-2 rounded-lg">
               <Clock size={14} /> 40 Minutes
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto h-screen scroll-smooth">
        
        {/* --- STUDY TAB --- */}
        {activeTab === 'study' && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Lecture Notes Revision</h2>
              <p className="text-slate-500 text-lg">Comprehensive summary of Lectures 1-5.</p>
            </div>

            <LectureModule 
              title="Lecture 1: Scalar Fields" 
              subtitle="Definitions & Level Surfaces" 
              icon={Globe} 
              color="bg-blue-500"
            >
              <p>A <strong>Scalar Field φ(x,y,z)</strong> assigns a real number (like temp or density) to points in space.</p>
              <div className="my-4">
                <h4 className="font-bold text-slate-700 text-sm mb-2">Level Surfaces</h4>
                <p>Defined by φ(x,y,z) = c. For example, φ = x² + y² + z² = c are concentric spheres.</p>
              </div>
              <FormulaCard 
                title="Normal Vector Property" 
                latex="∇φ ⊥ Surface" 
                note="The gradient vector is always perpendicular to the level surface."
              />
            </LectureModule>

            <LectureModule 
              title="Lecture 2: The Gradient" 
              subtitle="Directional Derivatives & Tangent Planes" 
              icon={Activity} 
              color="bg-emerald-500"
            >
              <p>The Gradient <strong>∇φ</strong> points in the direction of maximum increase. Its magnitude |∇φ| is the rate of that increase.</p>
              <FormulaCard 
                title="Directional Derivative" 
                latex="D_u φ = ∇φ ⋅ û" 
                note="Crucial: u must be a unit vector (divide by magnitude if needed)."
              />
              <FormulaCard 
                title="Tangent Plane Equation" 
                latex="∇φ ⋅ (r - r₀) = 0" 
                note="Or: (∂φ/∂x)(x-x₀) + (∂φ/∂y)(y-y₀) + (∂φ/∂z)(z-z₀) = 0"
              />
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-100 text-sm">
                <strong className="text-yellow-800 block mb-1">Field Lines:</strong>
                <p className="text-yellow-900">For vector field A = (a,b,c), field lines satisfy:</p>
                <p className="font-mono mt-1 text-center bg-white/50 rounded py-1">dx/a = dy/b = dz/c</p>
              </div>
            </LectureModule>

            <LectureModule 
              title="Lecture 3: Standard Coordinates" 
              subtitle="Cylindrical & Spherical Polars" 
              icon={Compass} 
              color="bg-indigo-500"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-slate-700 mb-2">Cylindrical (r, θ, z)</h4>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>x = r cosθ</li>
                    <li>y = r sinθ</li>
                    <li>z = z</li>
                  </ul>
                  <div className="mt-2 bg-slate-50 p-2 rounded text-xs font-mono border">
                    ds² = dr² + r²dθ² + dz²
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-slate-700 mb-2">Spherical (r, θ, φ)</h4>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>x = r sinθ cosφ</li>
                    <li>y = r sinθ sinφ</li>
                    <li>z = r cosθ</li>
                  </ul>
                  <div className="mt-2 bg-slate-50 p-2 rounded text-xs font-mono border">
                    ds² = dr² + r²dθ² + r²sin²θ dφ²
                  </div>
                </div>
              </div>
            </LectureModule>

            <LectureModule 
              title="Lecture 4: Curvilinear Coordinates" 
              subtitle="Generalizing Gradient, Divergence & Curl" 
              icon={Box} 
              color="bg-rose-500"
            >
              <p className="text-sm mb-4">For a general metric ds² = h₁²du² + h₂²dv² + h₃²dw², the operators change significantly.</p>
              <FormulaCard 
                title="Gradient in General Coords" 
                latex="∇φ = Σ (1/hᵢ) (∂φ/∂uᵢ) êᵢ" 
                note="Note the 1/h factor for each component!"
              />
              <FormulaCard 
                title="Divergence in General Coords" 
                latex="∇⋅A = (1/h₁h₂h₃) [ ∂(h₂h₃A₁)/∂u + ... ]" 
                note="The determinant factor 1/H is key here."
              />
            </LectureModule>

            <LectureModule 
              title="Lecture 5: Elements & Green's Theorem" 
              subtitle="Integration Fundamentals" 
              icon={Sigma} 
              color="bg-amber-500"
            >
              <h4 className="font-bold text-slate-700 mb-2">Volume Elements (dV)</h4>
              <div className="grid grid-cols-2 gap-2 text-sm font-mono mb-4">
                <div className="bg-amber-50 p-2 rounded">Cylindrical: r dr dθ dz</div>
                <div className="bg-amber-50 p-2 rounded">Spherical: r²sinθ dr dθ dφ</div>
              </div>

              <h4 className="font-bold text-slate-700 mb-2">Green's Theorem (Plane)</h4>
              <FormulaCard 
                title="Circulation Form" 
                latex="∮ (P dx + Q dy) = ∬ (∂Q/∂x - ∂P/∂y) dA" 
              />
            </LectureModule>

            <div className="mt-12 text-center p-8 bg-gradient-to-br from-slate-900 to-indigo-900 rounded-3xl text-white shadow-xl">
              <Award size={48} className="mx-auto mb-4 text-yellow-400" />
              <h3 className="text-2xl font-bold mb-2">Ready for the Exam?</h3>
              <p className="text-slate-300 mb-6">Test your knowledge with the timed simulation.</p>
              <button 
                onClick={() => { setActiveTab('quiz'); window.scrollTo(0,0); }}
                className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
              >
                Go to Mock Exam <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* --- QUIZ TAB --- */}
        {activeTab === 'quiz' && !quizStarted && !quizFinished && (
          <div className="max-w-2xl mx-auto pt-10 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
              <Clock size={40} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Mid-Semester Exam Simulation</h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-left mb-8 max-w-lg mx-auto">
              <h3 className="font-bold text-slate-700 mb-4 border-b pb-2">Exam Conditions</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-center gap-3"><Clock size={18} className="text-orange-500" /> <strong>Time Limit:</strong> 40 Minutes</li>
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-green-500" /> <strong>Questions:</strong> 10 MCQs + 2 Essay Problems</li>
                <li className="flex items-center gap-3"><Layers size={18} className="text-blue-500" /> <strong>Topics:</strong> Lectures 1 through 5</li>
              </ul>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:scale-105 active:scale-95"
            >
              Start Examination
            </button>
          </div>
        )}

        {activeTab === 'quiz' && quizStarted && (
          <div className="max-w-3xl mx-auto">
            {/* Exam Header */}
            <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-100 sticky top-4 z-30">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase">Question</span>
                <p className="text-xl font-bold text-slate-800">{currentQuestion + 1} <span className="text-slate-400 text-base">/ {mcqData.length}</span></p>
              </div>
              <Timer duration={40 * 60} onTimeUp={handleFinishQuiz} />
            </div>

            {/* Question Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 min-h-[400px] flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <h3 className="text-xl font-medium text-slate-800 mb-8 leading-relaxed">
                  {mcqData[currentQuestion].question}
                </h3>
                <div className="space-y-3">
                  {mcqData[currentQuestion].options.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setAnswers({...answers, [mcqData[currentQuestion].id]: opt.id})}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 group ${
                        answers[mcqData[currentQuestion].id] === opt.id 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900' 
                        : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                        answers[mcqData[currentQuestion].id] === opt.id ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600 group-hover:bg-indigo-200'
                      }`}>
                        {opt.id}
                      </span>
                      <span className="font-medium">{opt.text}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
                <button 
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  className="text-slate-400 hover:text-slate-600 disabled:opacity-30 font-medium px-4 py-2"
                >
                  Previous
                </button>
                
                {currentQuestion < mcqData.length - 1 ? (
                  <button 
                    onClick={() => setCurrentQuestion(currentQuestion + 1)}
                    className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-slate-800 transition-colors flex items-center gap-2"
                  >
                    Next Question <ChevronDown className="rotate-[-90deg]" size={16} />
                  </button>
                ) : (
                   <button 
                    onClick={handleFinishQuiz}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-lg shadow-green-200"
                  >
                    Submit Exam
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Results View */}
        {activeTab === 'quiz' && quizFinished && (
           <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-500">
             <div className="text-center mb-10">
                <div className="inline-block p-4 rounded-full bg-indigo-100 mb-4">
                  <Award size={40} className="text-indigo-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">Exam Completed</h2>
                <p className="text-slate-500 mt-2">You scored <strong className="text-indigo-600 text-xl">{calculateScore()} / {mcqData.length}</strong> on the MCQ section.</p>
             </div>

             <div className="grid md:grid-cols-2 gap-8">
               <div>
                 <h3 className="font-bold text-slate-400 uppercase tracking-wider mb-4 border-b pb-2">MCQ Review</h3>
                 <div className="space-y-4">
                   {mcqData.map(q => {
                     const isCorrect = answers[q.id] === q.correctId;
                     return (
                       <div key={q.id} className={`p-4 rounded-xl border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                         <div className="flex justify-between items-start mb-2">
                            <p className="font-bold text-sm text-slate-800 w-11/12">{q.question}</p>
                            {isCorrect ? <CheckCircle size={16} className="text-green-600" /> : <XCircle size={16} className="text-red-600" />}
                         </div>
                         <p className="text-xs text-slate-600 mt-2"><strong className="text-slate-800">Explanation:</strong> {q.explanation}</p>
                       </div>
                     )
                   })}
                 </div>
               </div>

               <div>
                 <h3 className="font-bold text-slate-400 uppercase tracking-wider mb-4 border-b pb-2">Essay Solutions</h3>
                 <div className="space-y-6">
                   {essayData.map(essay => (
                     <div key={essay.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                       <div className="p-4 bg-slate-50 border-b border-slate-100">
                         <h4 className="font-bold text-slate-800">{essay.title}</h4>
                       </div>
                       <div className="p-4">
                         <div className="text-sm text-slate-600 mb-4">{essay.problem}</div>
                         <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
                           <h5 className="text-xs font-bold text-indigo-800 uppercase mb-2">Model Solution</h5>
                           {essay.solution}
                         </div>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
             
             <div className="text-center mt-12 pb-12">
               <button 
                 onClick={() => { setQuizFinished(false); setQuizStarted(false); window.scrollTo(0,0); }}
                 className="text-slate-500 hover:text-slate-800 font-medium underline"
               >
                 Back to Study Mode
               </button>
             </div>
           </div>
        )}

      </main>
    </div>
  );
}
