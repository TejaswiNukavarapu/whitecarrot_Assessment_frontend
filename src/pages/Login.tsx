import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Building2, Lock, Mail, Sparkles } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuthContext();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await signIn(email, password);
      if (!error && data) {
        toast.success('Welcome back!');
        
        // Check user role and company from login response
        const userRoles = data.roles || [];
        const userCompany = data.company;
        
        // Handle both formats: ['candidate'] or [{role: 'candidate'}]
        const isUserCandidate = userRoles.some((r: any) => 
          (typeof r === 'string' && r === 'candidate') || 
          (typeof r === 'object' && r.role === 'candidate')
        );
        
        const isUserRecruiter = userRoles.some((r: any) => 
          (typeof r === 'string' && (r === 'recruiter' || r === 'admin')) || 
          (typeof r === 'object' && (r.role === 'recruiter' || r.role === 'admin'))
        );
        
        // Redirect based on role
        if (isUserRecruiter && userCompany?.slug) {
          // Recruiter/Admin with company - go to edit page
          navigate(`/${userCompany.slug}/edit`);
        } else if (isUserCandidate) {
          // Candidate - go to jobs dashboard
          navigate('/dashboard');
        } else if (isUserRecruiter) {
          // Recruiter/Admin without company - show message and stay on login or go to home
          toast.warning('No company associated with your account. Please contact support.');
          navigate('/');
        } else {
          // Unknown role - go to home
          navigate('/');
        }
      } else {
        toast.error('Invalid credentials. Please check your email and password.');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">

      <header className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl text-foreground">CareerHub</span>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-in-up">
          <Card className="border-0 shadow-xl">
            <CardHeader className="space-y-1 text-center pb-2">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-primary" />
              </div>
              <CardTitle className="text-2xl font-display font-bold">
                Recruiter Portal
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Sign in to manage your company's careers page
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="recruiter@company.io"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-11"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 h-11"
                      autoComplete="current-password"
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full h-11 font-semibold bg-gradient-hero hover:opacity-90 transition-opacity"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Login;
