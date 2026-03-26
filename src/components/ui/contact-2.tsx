

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Contact2Props {
  title?: string;
  description?: string;
  phone?: string;
  email?: string;
  web?: { label: string; url: string };
}

export const Contact2 = ({
  title = "Contact Us",
  description = "We are available for questions, feedback, or collaboration opportunities. Let us know how we can help!",
  phone = "(123) 34567890",
  email = "email@example.com",
  web = { label: "shadcnblocks.com", url: "https://shadcnblocks.com" },
}: Contact2Props) => {
  return (
    <section className="pb-32 pt-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col justify-between gap-16 lg:flex-row lg:gap-32">
          <div className="flex max-w-sm flex-col justify-start gap-12">
            <div className="text-center lg:text-left space-y-4">
              <h1 className="mb-2 text-6xl font-semibold lg:mb-4 lg:text-7xl">
                {title}
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-md">{description}</p>
            </div>
            <div className="mx-auto w-fit lg:mx-0">
              <h3 className="mb-6 text-center text-2xl font-semibold lg:text-left">
                Contact Details
              </h3>
              <ul className="ml-4 list-disc">
                <li>
                  <span className="font-bold">Phone: </span>
                  {phone}
                </li>
                <li>
                  <span className="font-bold">Email: </span>
                  <a href={`mailto:${email}`} className="underline">
                    {email}
                  </a>
                </li>
                <li>
                  <span className="font-bold">Web: </span>
                  <a href={web.url} target="_blank" className="underline">
                    {web.label}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex w-full max-w-screen-md flex-col gap-10 rounded-3xl border border-white/10 p-10 md:p-16 bg-white/5 backdrop-blur-md shadow-2xl">
            <div className="flex gap-4">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="firstname">First Name</Label>
                <Input type="text" id="firstname" placeholder="First Name" className="bg-white/5 border-white/10" />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="lastname">Last Name</Label>
                <Input type="text" id="lastname" placeholder="Last Name" className="bg-white/5 border-white/10" />
              </div>
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input type="email" id="email" placeholder="Email" className="bg-white/5 border-white/10" />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="subject">Subject</Label>
              <Input type="text" id="subject" placeholder="Subject" className="bg-white/5 border-white/10" />
            </div>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="message">Message</Label>
              <Textarea placeholder="Type your message here." id="message" className="bg-white/5 border-white/10" />
            </div>
            <Button className="w-full bg-white text-black hover:bg-white/90">Send Message</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
