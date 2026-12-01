import { useEffect } from "react";

// Vbout creates the launcher, greeting, and conversation frame. Enhance those
// elements instead of rendering a second launcher with the same IDs.
const ChatBot = () => {
  useEffect(() => {
    const enhanced = new Set<HTMLElement>();
    let observedFrame: HTMLIFrameElement | null = null;

    const activateWithKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        (event.currentTarget as HTMLElement).click();
      }
    };

    const enhanceButton = (element: HTMLElement | null, label: string) => {
      if (!element || enhanced.has(element)) return;
      element.setAttribute("role", "button");
      element.setAttribute("aria-label", label);
      element.tabIndex = 0;
      element.addEventListener("keydown", activateWithKeyboard);
      enhanced.add(element);
    };

    const updateExpanded = () => {
      const launcher = document.getElementById("ob-chatbot-icon");
      const open = !!observedFrame && observedFrame.style.display !== "none";
      launcher?.setAttribute("aria-expanded", String(open));
      if (observedFrame) launcher?.setAttribute("aria-controls", observedFrame.id);
    };
    const frameObserver = new MutationObserver(updateExpanded);

    const enhanceWidget = () => {
      enhanceButton(document.getElementById("ob-chatbot-icon"), "Open chat");

      const greeting = document.getElementById("ob-chatbot-default-prompt");
      const avatar = greeting?.querySelector("img");
      if (avatar) {
        avatar.src = "/neevicon.png";
        avatar.alt = "";
      }
      enhanceButton(greeting?.querySelector<HTMLElement>("div:first-child > span") ?? null, "Dismiss chat greeting");

      const frame = document.querySelector<HTMLIFrameElement>("#ob-chatbot-iframe");
      if (frame && frame !== observedFrame) {
        frame.title = "Neev live chat";
        frameObserver.disconnect();
        frameObserver.observe(frame, { attributes: true, attributeFilter: ["style"] });
        observedFrame = frame;
      }
      updateExpanded();
    };

    const observer = new MutationObserver(enhanceWidget);
    observer.observe(document.body, { childList: true });
    enhanceWidget();

    return () => {
      observer.disconnect();
      frameObserver.disconnect();
      enhanced.forEach(element => element.removeEventListener("keydown", activateWithKeyboard));
    };
  }, []);

  return null;
};

export default ChatBot;
