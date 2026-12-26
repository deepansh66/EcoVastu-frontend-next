import { headerHtml } from "@/lib/previewHtml";

// Header markup copied verbatim from the approved preview (links rewritten to
// real routes by the port generator). Rendered via innerHTML so the EN/Hinglish
// toggle can swap data-en/data-hi text exactly as the preview script did.
export default function SiteHeader() {
  return <div className="site-header-shell" dangerouslySetInnerHTML={{ __html: headerHtml }} />;
}
