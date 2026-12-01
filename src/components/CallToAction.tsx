import { forwardRef, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type HubSpotWindow = Window & {
  hbspt?: {
    forms: {
      create(options: {
        region: string;
        portalId: string;
        formId: string;
        target: string;
        onFormReady: () => void;
      }): void;
    };
  };
};

const CallToAction = forwardRef<HTMLElement>(function CallToAction(_, ref) {
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    const portalId = import.meta.env.VITE_HUBSPOT_PORTALID;
    const formId = import.meta.env.VITE_HUBSPOT_FORMID;
    if (!portalId || !formId) return;

    let active = true;
    const mountForm = () => {
      if (!active) return;
      (window as HubSpotWindow).hbspt?.forms.create({
        region: "na1",
        portalId,
        formId,
        target: "#hubspotForm",
        onFormReady: () => { if (active) setFormReady(true); },
      });
    };
    const script = document.createElement("script");
    if ((window as HubSpotWindow).hbspt?.forms) {
      mountForm();
    } else {
      script.src = "https://js.hsforms.net/forms/shell.js";
      script.addEventListener("load", mountForm);
      document.body.appendChild(script);
    }
    return () => {
      active = false;
      script.removeEventListener("load", mountForm);
      script.remove();
    };
  }, []);

  return (
    <section id="contact" className="landing-contact" ref={ref} aria-labelledby="contact-invitation">
      <div className="contact-layout">
        <div data-reveal>
          <h2 id="contact-invitation">Ready to Transform Your Data Life Cycle?</h2>
          <p>Join the hundreds of companies unlocking the full potential of their data with Neev.</p>
        </div>
        <div className="contact-action" data-form-ready={formReady || undefined}>
          {formReady ? <h3>Contact Us</h3> : (
            <a className="contact-email" href="mailto:info@neevdata.com">
              Contact Us <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          <div id="hubspotForm" />
        </div>
      </div>
    </section>
  );
});

export default CallToAction;
