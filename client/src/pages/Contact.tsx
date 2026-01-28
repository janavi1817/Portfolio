import { PageTransition } from "@/components/PageTransition";
import { useSendMessage } from "@/hooks/use-portfolio";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Contact() {
  const mutation = useSendMessage();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertMessage) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex flex-col justify-center max-w-2xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-4">
            LET'S <span className="text-accent">TALK</span>
          </h1>
          <p className="text-muted-foreground font-mono">
            Got a project? Need a dev? Or just want to say hi?
          </p>
        </motion.div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-2">
            <label className="font-mono text-sm text-primary uppercase">Name</label>
            <input 
              {...form.register("name")}
              className="w-full bg-transparent border-b-2 border-white/20 py-4 text-xl font-display text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/10"
              placeholder="ENTER_NAME"
            />
            {form.formState.errors.name && (
              <p className="text-destructive text-xs font-mono">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="font-mono text-sm text-primary uppercase">Email</label>
            <input 
              {...form.register("email")}
              className="w-full bg-transparent border-b-2 border-white/20 py-4 text-xl font-display text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/10"
              placeholder="ENTER_EMAIL"
            />
             {form.formState.errors.email && (
              <p className="text-destructive text-xs font-mono">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="font-mono text-sm text-primary uppercase">Message</label>
            <textarea 
              {...form.register("message")}
              rows={4}
              className="w-full bg-transparent border-b-2 border-white/20 py-4 text-xl font-display text-white focus:outline-none focus:border-primary transition-colors resize-none placeholder:text-white/10"
              placeholder="TRANSMIT_DATA..."
            />
             {form.formState.errors.message && (
              <p className="text-destructive text-xs font-mono">{form.formState.errors.message.message}</p>
            )}
          </div>

          <button 
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-6 bg-white text-black font-black font-display text-2xl hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="animate-spin" /> SENDING...
              </>
            ) : (
              "TRANSMIT_MESSAGE"
            )}
          </button>
        </form>
        
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-between gap-4 font-mono text-sm text-muted-foreground">
          <span>BASED_IN_MYSORE, KARNATAKA</span>
          <a href="mailto:janavipatel127@gmail.com" className="hover:text-primary transition-colors">JANAVIPATEL127@GMAIL.COM</a>
          <a href="https://www.linkedin.com/in/janavi-n-s" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LINKEDIN</a>
        </div>
      </div>
    </PageTransition>
  );
}
