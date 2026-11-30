import { useState, FormEvent } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Lock, ArrowLeft, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setError('');

    const trimmed = password.trim();
    if (!trimmed) {
      setError('يرجى إدخال كلمة المرور أو كود الدخول');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await signIn(trimmed);
      if (!res.success) {
        setError(res.error || 'كلمة المرور غير صحيحة');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err?.message || 'حدث خطأ غير متوقع');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-card/70 border border-border/80 shadow-card backdrop-blur-xl animate-fade-in" dir="rtl">
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-16 h-16 gradient-gold rounded-2xl flex items-center justify-center shadow-gold mb-4 animate-float">
          <KeyRound className="text-primary-foreground" size={30} />
        </div>
        <h2 className="text-2xl font-bold text-gradient-gold mb-2">تسجيل الدخول</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          أدخل كود المرور للوصول إلى مكتبة التدريبات والدروس الصوتية
        </p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="password-input" className="text-sm font-medium text-foreground/90 block text-right">
            كلمة المرور / كود الدخول
          </label>
          <div className="relative">
            <Input
              id="password-input"
              type="text"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="مثال: SAFWA-XXXXX"
              className="text-center font-mono text-base tracking-wider bg-secondary/50 border-border focus-visible:ring-primary h-12"
              autoFocus
              disabled={isSubmitting}
            />
            <Lock className="absolute left-3 top-3.5 text-muted-foreground" size={18} />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/15 border border-destructive/30 text-destructive text-sm animate-fade-in" role="alert">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Button
          type="submit"
          disabled={!password.trim() || isSubmitting}
          className="w-full h-12 text-base font-semibold gradient-gold text-primary-foreground shadow-gold hover:opacity-95 transition-all flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <span>جاري التحقق...</span>
          ) : (
            <>
              <span>دخول للمكتبة</span>
              <ArrowLeft size={18} />
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 pt-5 border-t border-border/50 text-center">
        <p className="text-xs text-muted-foreground">
          المحتوى مخصص للتدريب الداخلي. إذا لم يكن لديك كود، يرجى مراجعة الإدارة.
        </p>
      </div>
    </div>
  );
}
