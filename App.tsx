
import React, { useState } from 'react';
import { BookOpen, Calculator, ClipboardList, MessageSquare, Menu, X, ChevronRight, GraduationCap } from 'lucide-react';
import { AppTab } from './types';
import { LESSONS, QUIZ_QUESTIONS } from './constants';
import Quiz from './components/Quiz';
import AITutor from './components/AITutor';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.LEARN);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.LEARN:
        return (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h1 className="text-4xl font-bold text-indigo-900 mb-4">ยินดีต้อนรับสู่โลกของสมการ!</h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                สมการเปรียบเสมือนการไขปริศนาทางคณิตศาสตร์ 
                ที่นี่เราจะพาคุณไปทำความเข้าใจพื้นฐาน ตั้งแต่ความหมายไปจนถึงวิธีการแก้สมการอย่างง่าย
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LESSONS.map((lesson, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-indigo-700 mb-3 flex items-center">
                    <span className="bg-indigo-100 text-indigo-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                      {idx + 1}
                    </span>
                    {lesson.title}
                  </h3>
                  <p className="text-slate-600 mb-4">{lesson.content}</p>
                  {lesson.formula && (
                    <div className="bg-slate-50 p-3 rounded-lg font-mono text-center text-indigo-800 text-lg mb-4 border border-indigo-50">
                      {lesson.formula}
                    </div>
                  )}
                  {lesson.example && (
                    <div className="bg-indigo-50/50 p-4 rounded-xl">
                      <p className="font-bold text-indigo-900 mb-2">💡 ตัวอย่าง:</p>
                      <p className="text-indigo-800 font-medium mb-2">{lesson.example.problem}</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-700 text-sm">
                        {lesson.example.solution.map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button 
              onClick={() => setActiveTab(AppTab.QUIZ)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
            >
              <ClipboardList size={24} />
              พร้อมทำแบบทดสอบแล้วหรือยัง?
            </button>
          </div>
        );
      case AppTab.FORMULAS:
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-3xl font-bold text-indigo-900 mb-6">สูตรและกฎพื้นฐาน</h2>
              <div className="space-y-4">
                {[
                  { title: "กฎการบวก/ลบ", desc: "นำจำนวนเท่ากันมาบวกหรือลบทั้งสองข้างของสมการ", formula: "x - a = b → x = b + a" },
                  { title: "กฎการคูณ/หาร", desc: "นำจำนวนเท่ากัน (ที่ไม่ใช่ศูนย์) มาคูณหรือหารทั้งสองข้าง", formula: "ax = b → x = b/a" },
                  { title: "การตรวจคำตอบ", desc: "นำค่าที่ได้ไปแทนในตัวแปรเดิม ถ้าฝั่งซ้ายเท่ากับฝั่งขวา แสดงว่าคำตอบถูกต้อง", formula: "Check: LHS = RHS" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="mb-4 md:mb-0">
                      <h4 className="font-bold text-lg text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                    <div className="bg-white px-6 py-3 rounded-xl border border-indigo-100 font-mono text-indigo-700 font-bold shadow-sm">
                      {item.formula}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case AppTab.QUIZ:
        return <Quiz questions={QUIZ_QUESTIONS} onRestart={() => setActiveTab(AppTab.QUIZ)} />;
      case AppTab.AI_TUTOR:
        return <AITutor />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Calculator className="text-white" size={24} />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight">สมการน่ารู้</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavButton active={activeTab === AppTab.LEARN} onClick={() => setActiveTab(AppTab.LEARN)} icon={<BookOpen size={18} />} label="บทเรียน" />
            <NavButton active={activeTab === AppTab.FORMULAS} onClick={() => setActiveTab(AppTab.FORMULAS)} icon={<GraduationCap size={18} />} label="รวมสูตร" />
            <NavButton active={activeTab === AppTab.QUIZ} onClick={() => setActiveTab(AppTab.QUIZ)} icon={<ClipboardList size={18} />} label="แบบทดสอบ" />
            <NavButton active={activeTab === AppTab.AI_TUTOR} onClick={() => setActiveTab(AppTab.AI_TUTOR)} icon={<MessageSquare size={18} />} label="AI Tutor" />
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 py-4 flex flex-col gap-2 px-4 shadow-xl">
             <NavButton active={activeTab === AppTab.LEARN} onClick={() => { setActiveTab(AppTab.LEARN); setIsMenuOpen(false); }} icon={<BookOpen size={18} />} label="บทเรียน" fullWidth />
             <NavButton active={activeTab === AppTab.FORMULAS} onClick={() => { setActiveTab(AppTab.FORMULAS); setIsMenuOpen(false); }} icon={<GraduationCap size={18} />} label="รวมสูตร" fullWidth />
             <NavButton active={activeTab === AppTab.QUIZ} onClick={() => { setActiveTab(AppTab.QUIZ); setIsMenuOpen(false); }} icon={<ClipboardList size={18} />} label="แบบทดสอบ" fullWidth />
             <NavButton active={activeTab === AppTab.AI_TUTOR} onClick={() => { setActiveTab(AppTab.AI_TUTOR); setIsMenuOpen(false); }} icon={<MessageSquare size={18} />} label="AI Tutor" fullWidth />
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="text-white" size={24} />
              <span className="text-xl font-bold text-white">สมการน่ารู้</span>
            </div>
            <p className="text-sm">แพลตฟอร์มการเรียนรู้คณิตศาสตร์ที่ทำให้เรื่องยากกลายเป็นเรื่องง่าย</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">ลิงก์ภายใน</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setActiveTab(AppTab.LEARN)} className="hover:text-white transition-colors">บทเรียน</button></li>
              <li><button onClick={() => setActiveTab(AppTab.FORMULAS)} className="hover:text-white transition-colors">สูตรคำนวณ</button></li>
              <li><button onClick={() => setActiveTab(AppTab.QUIZ)} className="hover:text-white transition-colors">แบบทดสอบ</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">ติดต่อเรา</h4>
            <p className="text-sm">สร้างขึ้นเพื่อเป็นแหล่งเรียนรู้เสริมทักษะคณิตศาสตร์สำหรับทุกคน</p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          © 2024 สมการน่ารู้. Powered by Google Gemini.
        </div>
      </footer>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  fullWidth?: boolean;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label, fullWidth }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
      active 
        ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    } ${fullWidth ? 'w-full' : ''}`}
  >
    {icon}
    {label}
  </button>
);

export default App;
