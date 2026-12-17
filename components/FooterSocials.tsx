import { FacebookIcon, InstagramIcon } from "./SocialIcons";

export function IGLink() {
  return (
    <a
      href="https://www.instagram.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="socialButton"
      aria-label="Din Casa Mare pe Instagram"
    >
      <InstagramIcon width={17} height={17} />
    </a>
  );
}

export function FBLink() {
  return (
    <a
      href="https://www.facebook.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="socialButton"
      aria-label="Din Casa Mare pe Facebook"
    >
      <FacebookIcon width={17} height={17} />
    </a>
  );
}
