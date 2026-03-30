import { HelpCircle, Mail, MessageSquare, Book } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Help & Support</h1>
        <p className="text-muted-foreground text-lg italic">
          Everything you need to master your decision-making process.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl border bg-card hover:border-primary/50 transition-all space-y-4">
          <div className="p-3 rounded-2xl bg-indigo-500/10 w-fit">
            <Book className="h-6 w-6 text-indigo-500" />
          </div>
          <h3 className="font-bold text-xl">Documentation</h3>
          <p className="text-sm text-muted-foreground">
            Learn how our AI analysis and weighted scoring algorithms work.
          </p>
          <button className="text-sm font-bold text-primary hover:underline italic">Read Docs →</button>
        </div>

        <div className="p-6 rounded-3xl border bg-card hover:border-primary/50 transition-all space-y-4">
          <div className="p-3 rounded-2xl bg-purple-500/10 w-fit">
            <MessageSquare className="h-6 w-6 text-purple-500" />
          </div>
          <h3 className="font-bold text-xl">Discord Community</h3>
          <p className="text-sm text-muted-foreground">
            Join other decision-makers and share your strategies.
          </p>
          <button className="text-sm font-bold text-primary hover:underline italic">Join Server →</button>
        </div>

        <div className="p-6 rounded-3xl border bg-card hover:border-primary/50 transition-all space-y-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 w-fit">
            <Mail className="h-6 w-6 text-blue-500" />
          </div>
          <h3 className="font-bold text-xl">Email Support</h3>
          <p className="text-sm text-muted-foreground">
            Having trouble? Our team is here to help you 24/7.
          </p>
          <button className="text-sm font-bold text-primary hover:underline italic">Contact Us →</button>
        </div>
      </div>

      <div className="p-8 rounded-3xl border bg-indigo-500/5 space-y-4">
        <h3 className="text-xl font-bold">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {[
            { q: "Is my data private?", a: "Yes, all your decision data is stored locally in your browser by default." },
            { q: "How accurate is the AI?", a: "Our AI uses advanced models to provide qualitative insights based on your input data." },
            { q: "Can I use it for free?", a: "Decision Helper is currently free to use while we are in beta!" }
          ].map((item, i) => (
            <div key={i} className="space-y-1">
              <p className="font-bold text-sm">{item.q}</p>
              <p className="text-sm text-muted-foreground italic">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
