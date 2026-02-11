import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaLinkedin, FaGithub, FaXTwitter } from "react-icons/fa6"; 
import { cn } from "../lib/utilis";

export const ContactSection = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_yoent9l",
        "template_z0dk9un",
        form.current,
        "s14MmrKeUXtZ0WCjX"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          setIsSending(false);
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message, please try again.");
          setIsSending(false);
          console.error(error);
        }
      );
  };

  return (
    <section id="contact" className="py-24 px-4 relative flex flex-col items-center z-10">
      <div className="container mx-auto max-w-3xl text-center space-y-8">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
          Get in <span className="text-primary ">Touch</span>
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          I'm open to <span className="text-blue-400">freelance work</span>, 
          exciting <span className="text-purple-400">collaborations</span>, 
          or <span className="text-emerald-400">hiring opportunities</span>.
        </p>

        <form ref={form} onSubmit={sendEmail} className="space-y-4 max-w-md mx-auto">
          <input 
            type="text" 
            name="from_name" 
            placeholder="Your Name" 
            required 
            className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-foreground"
          />
          <input 
            type="email" 
            name="from_email" 
            placeholder="Your Email" 
            required 
            className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-foreground"
          />
          <textarea 
            name="message" 
            placeholder="Your Message" 
            required 
            rows="4"
            className="w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-foreground resize-none"
          />
          
          <div className="flex justify-center gap-8 items-center py-6">
            <button 
              type="submit" 
              disabled={isSending}
              className={cn(
                "transition-transform hover:scale-125 disabled:opacity-50 outline-none",
                isSending ? "animate-pulse" : ""
              )}
              title="Send Message"
            >
              <FaEnvelope className="text-red-500 w-10 h-10" />
            </button>

            {/* Changed from text-white to text-foreground */}
            <a href="https://github.com/SamirKumar434" target="_blank" rel="noopener noreferrer" className="transition-transform hover:scale-125">
              <FaGithub className="text-foreground w-8 h-8" />
            </a>

            {/* Changed from text-white to text-foreground */}
            <a 
              href="https://x.com/Samir_kumar19" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="transition-transform hover:scale-125"
            >
              <FaXTwitter className="text-foreground w-8 h-8" />
            </a>

            <a href="https://www.linkedin.com/in/samir-kumar-sahu-1726883a6" target="_blank" rel="noopener noreferrer" className="transition-transform hover:scale-125">
              <FaLinkedin className="text-[#0077B5] w-8 h-8" />
            </a>
          </div>
        </form>

        <p className="text-lg font-medium pt-4 italic opacity-80">
          {isSending ? "Sending your message..." : "Looking forward to connecting!"}
        </p>
      </div>
    </section>
  );
};