import { Layout, TimeBlockItem } from './components/UI';

function App() {
  return (
    <Layout>
      <header className="mb-16">
        <h2 className="text-5xl font-extrabold tracking-tighter mb-4 text-white">
          Shadow Calendar
        </h2>
        <p className="text-slate max-w-md leading-relaxed">
          The AI has parsed your activity logs. Review and approve blocks to commit them to your timesheet.
        </p>
      </header>

      <section>
        <div className="text-[10px] uppercase tracking-[0.3em] text-slate font-bold mb-8 flex items-center gap-4">
          <span>Today // Feb 01</span>
          <div className="h-[1px] flex-1 bg-white/5"></div>
        </div>

        <TimeBlockItem 
          title="Refactoring Auth Middleware & Unit Tests"
          duration="10:00 - 11:45"
          category="Development"
          isApproved={true}
        />
        
        <TimeBlockItem 
          title="Standup Meeting & Sprint Planning"
          duration="09:00 - 10:00"
          category="Meeting"
        />

        <TimeBlockItem 
          title="Investigation: Memory leak in worker nodes"
          duration="13:00 - 14:30"
          category="Bugfix"
        />
      </section>
    </Layout>
  );
}

export default App;
