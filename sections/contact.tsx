import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactInfo } from "@/components/contact/contact-info";

export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          description="Have a role, project, or idea in mind? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2" y={30}>
            <ContactInfo />
          </Reveal>
          <Reveal className="lg:col-span-3" delay={0.1} y={30}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
