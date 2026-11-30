import { Headphones, Shield, LogOut } from "lucide-react";
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
  const { user, signOut } = useAuth();
  return (
    <header className="py-8 px-4" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-4 animate-fade-in">
          <div className="w-16 h-16 gradient-gold rounded-2xl flex items-center justify-center shadow-gold animate-float">
            <Headphones className="text-primary-foreground" size={32} />
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-center text-gradient-gold mb-3 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          مكتبة التدريبات السياحية
        </h1>

        <p className="text-center text-muted-foreground text-lg mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          استمع إلى الدروس التعليمية حول الوجهات السياحية المختلفة
        </p>

        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Shield className="text-primary" size={16} />
          <span>محتوى محمي - للاستماع فقط</span>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {user ? (
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-secondary/60 border border-border/80 text-sm shadow-sm backdrop-blur animate-fade-in">
              <span className="text-muted-foreground text-xs md:text-sm">
                كود الدخول: <span className="font-mono text-primary font-bold">{user.code || user.username}</span>
              </span>
              <span className="text-border">|</span>
              <button
                onClick={() => signOut()}
                className="inline-flex items-center gap-1 text-destructive hover:text-destructive/80 text-xs font-medium transition-colors"
                title="تسجيل خروج"
              >
                <LogOut size={13} />
                <span>تسجيل خروج</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-sm text-primary underline">تسجيل الدخول</Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
