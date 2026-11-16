import { describe, expect, it, vi } from "vitest";
import { IFRAME_URL, resolveDialerUrl } from "../src/utils/contants";
import { JustCallDialerEventEmitter } from "../src/dialer/justcall-dialer-event-emitter";

describe("resolveDialerUrl", () => {
  it("defaults to the US dialer", () => {
    expect(resolveDialerUrl()).toEqual({
      url: IFRAME_URL,
      origin: "https://app.justcall.io",
    });
  });

  it("returns the AU dialer URL and origin", () => {
    expect(resolveDialerUrl("https://app.au.justcall.io/dialer")).toEqual({
      url: "https://app.au.justcall.io/dialer",
      origin: "https://app.au.justcall.io",
    });
  });

  it("rejects non-https and invalid URLs", () => {
    expect(resolveDialerUrl("http://app.au.justcall.io/dialer")).toBeNull();
    expect(resolveDialerUrl("/dialer")).toBeNull();
  });
});

describe("JustCallDialerEventEmitter target origin", () => {
  const makeIframe = () => {
    const postMessage = vi.fn();
    return {
      iframe: { contentWindow: { postMessage } } as unknown as HTMLIFrameElement,
      postMessage,
    };
  };

  it("posts to the US origin by default", () => {
    const { iframe, postMessage } = makeIframe();
    new JustCallDialerEventEmitter(iframe).handleExternalDial("+61200000000");
    expect(postMessage).toHaveBeenCalledWith(
      { type: "dial-number", phoneNumber: "+61200000000" },
      "https://app.justcall.io"
    );
  });

  it("posts to the configured regional origin", () => {
    const { iframe, postMessage } = makeIframe();
    const emitter = new JustCallDialerEventEmitter(
      iframe,
      "https://app.au.justcall.io"
    );
    emitter.handleExternalDial("+61200000000");
    emitter.handleIsLoggedIn();
    expect(postMessage).toHaveBeenNthCalledWith(
      1,
      { type: "dial-number", phoneNumber: "+61200000000" },
      "https://app.au.justcall.io"
    );
    expect(postMessage).toHaveBeenNthCalledWith(
      2,
      { type: "is-logged-in" },
      "https://app.au.justcall.io"
    );
  });
});
