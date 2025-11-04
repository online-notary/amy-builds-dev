const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <h1 className="text-6xl font-bold text-foreground">
            Welcome to Your Portfolio
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We've set up a clean React + Vite project for you. 
            Let's build your portfolio from here!
          </p>
          <div className="bg-card border border-border rounded-lg p-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">What's Next?</h2>
            <ul className="text-left space-y-3 text-muted-foreground">
              <li>✅ Project structure is now properly set up for Vite</li>
              <li>✅ All configuration files are in place</li>
              <li>🎨 Ready to add your components and design</li>
              <li>🚀 Tell me what sections you'd like to add first!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
