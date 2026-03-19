import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NeomorphButton from '../components/NeomorphButton';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate('/archive');
  };

  return (
    <main className="pt-32 pb-32 px-6 max-w-md mx-auto min-h-screen flex flex-col justify-center">
      <div className="neomorph-raised bg-surface p-10 rounded-3xl flex flex-col gap-8">
        <div className="text-center space-y-2">
          <span className="material-symbols-outlined text-primary-container text-5xl mb-2">lock</span>
          <h2 className="font-headline text-3xl font-black tracking-tighter uppercase">[ SYSTEM_AUTH ]</h2>
          <p className="text-secondary font-mono text-[10px] tracking-[0.2em] uppercase">Clearance Level 4 Required</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-mono text-[10px] font-bold text-secondary uppercase tracking-widest">
              {`<_>`} OPERATIVE_ID
            </label>
            <div className="neomorph-recessed bg-surface p-4 rounded-xl">
              <input 
                required 
                type="text" 
                placeholder="ENTER_ID..." 
                className="bg-transparent border-none outline-none w-full text-xs font-mono font-bold placeholder:text-secondary/50 text-on-surface focus:ring-0" 
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-mono text-[10px] font-bold text-secondary uppercase tracking-widest">
              {`<_>`} PASSCODE
            </label>
            <div className="neomorph-recessed bg-surface p-4 rounded-xl">
              <input 
                required 
                type="password" 
                placeholder="••••••••" 
                className="bg-transparent border-none outline-none w-full text-xs font-mono font-bold placeholder:text-secondary/50 text-on-surface focus:ring-0" 
              />
            </div>
          </div>

          <NeomorphButton variant="primary" type="submit" className="mt-4 py-4">
            AUTHENTICATE
          </NeomorphButton>
        </form>
      </div>
    </main>
  );
}
