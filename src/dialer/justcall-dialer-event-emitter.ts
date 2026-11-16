/* istanbul ignore file -- @preserve */

export class JustCallDialerEventEmitter {
  private dialerIframe: HTMLIFrameElement;
  private targetOrigin: string;

  constructor(
    iframe: HTMLIFrameElement,
    targetOrigin: string = "https://app.justcall.io"
  ) {
    this.dialerIframe = iframe;
    this.targetOrigin = targetOrigin;
  }

  public handleExternalDial(phoneNumber: string): void {
    this.dialerIframe.contentWindow!.postMessage(
      {
        type: "dial-number",
        phoneNumber,
      },
      this.targetOrigin
    );
  }

  public handleIsLoggedIn() {
    this.dialerIframe.contentWindow!.postMessage(
      {
        type: "is-logged-in",
      },
      this.targetOrigin
    );
  }
}
