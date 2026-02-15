export const Footer = () => {
    return (
      <footer id="contact" className="pt-32 pb-16 px-6 border-t border-white/5 bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-bold mb-10 tracking-tight">HAVE A VISION?</h2>
            <a 
              href="mailto:hello@synthstudio.ai" 
              className="text-2xl md:text-4xl text-primary font-medium hover:opacity-80 transition-opacity"
            >
              hello@synthstudio.ai
            </a>
          </div>
  
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 border-t border-white/5 pt-16">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <span className="material-icons text-white text-[10px]">play_arrow</span>
              </div>
              <span className="text-lg font-bold tracking-tight uppercase text-white">
                Synth<span className="text-primary">Studio</span>
              </span>
            </div>
  
            <div className="flex gap-8">
              <a href="#" className="text-slate-500 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">Vimeo</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">X (Twitter)</a>
            </div>
  
            <div className="text-slate-500 text-sm">
              © 2024 SynthStudio AI Production. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    );
  };
  
