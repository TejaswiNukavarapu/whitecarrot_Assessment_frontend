import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCompanies } from '@/hooks/useCompanies';
import { 
  Building2, 
  Palette, 
  Search, 
  Users, 
  Sparkles, 
  ArrowRight,
  CheckCircle2,
  Globe,
  Smartphone,
  BarChart3
} from 'lucide-react';

const Index = () => {
  const { companies, isLoading: companiesLoading } = useCompanies();
  
  const features = [
    {
      icon: Palette,
      title: 'Brand Customization',
      description: 'Set your colors, logo, banner, and culture video to match your company identity.'
    },
    {
      icon: Users,
      title: 'Content Sections',
      description: 'Add, remove, and reorder sections like About Us, Benefits, and Culture.'
    },
    {
      icon: Search,
      title: 'Job Search & Filters',
      description: 'Candidates can easily find roles by location, type, and job title.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Responsive',
      description: 'Beautiful experience on all devices - desktop, tablet, and mobile.'
    },
    {
      icon: Globe,
      title: 'SEO Optimized',
      description: 'Structured data, meta tags, and semantic HTML for better visibility.'
    },
    {
      icon: BarChart3,
      title: 'Multi-Company Support',
      description: 'Each company gets their own branded careers page with unique URL.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">

      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">CareerHub</span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Recruiter Login
                </Button>
              </Link>
              <Link to="/login">
                <Button size="sm" className="bg-gradient-hero hover:opacity-90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 bg-gradient-subtle" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Careers Page Builder for ATS
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
              Create Beautiful
              <span className="text-gradient block">Careers Pages</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Help recruiters build branded, mobile-friendly careers pages that tell their company's story and make it effortless for candidates to discover open roles.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/login">
                <Button size="lg" className="bg-gradient-hero hover:opacity-90 shadow-glow h-12 px-8">
                  Start Building
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              {companies.length > 0 && (
                <Link to={`/${companies[0].slug}/careers`}>
                  <Button variant="outline" size="lg" className="h-12 px-8">
                    View Example Page
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A complete solution for building and managing company careers pages
            </p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="card-interactive animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6">
                  <div 
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4"
                  >
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {companies.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
                Featured Companies
              </h2>
              <p className="text-muted-foreground text-lg">
                Explore careers pages built with CareerHub
              </p>
            </div>
            
            {companiesLoading ? (
              <div className="text-center text-muted-foreground">Loading companies...</div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto">
                {companies.slice(0, 2).map((company) => (
                  <Link 
                    key={company.slug} 
                    to={`/${company.slug}/careers`}
                    className="block"
                  >
                    <Card className="card-interactive h-full">
                      <CardContent className="pt-6 text-center">
                        <div 
                          className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-xl font-bold text-white mb-4"
                          style={{ backgroundColor: company.primary_color }}
                        >
                          {company.name.substring(0, 2).toUpperCase()}
                        </div>
                        <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                          {company.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          View careers page →
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              How It Works
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto">
            {[
              { step: '1', title: 'Login as Recruiter', desc: 'Access your company dashboard' },
              { step: '2', title: 'Customize Your Page', desc: 'Set brand colors, add sections, upload media' },
              { step: '3', title: 'Share With Candidates', desc: 'Publish and share your unique careers link' }
            ].map((item, index) => (
              <div key={item.step} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold text-xl mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-hero rounded-3xl p-8 sm:p-12 text-center text-primary-foreground">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">
              Ready to Build Your Careers Page?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Join companies using CareerHub to attract top talent with beautiful, branded careers pages.
            </p>
            <Link to="/login">
              <Button size="lg" variant="secondary" className="h-12 px-8 font-semibold">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center">
                <Building2 className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-foreground">CareerHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} CareerHub. Built for WhiteCarrot Assignment.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
