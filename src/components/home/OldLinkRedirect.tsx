import React from "react";

const MOVED = ["#services", "#work", "#process"];

/**
 * Sends old home page links, such as /#work, to the same section of the systems
 * page. The server never sees the part after "#", so this has to run in the
 * browser; inline and early, so the home page does not flash first.
 */
export default function OldLinkRedirect({ systemsPath }: { systemsPath: string }) {
  const script = `if(${JSON.stringify(MOVED)}.includes(location.hash))location.replace(${JSON.stringify(systemsPath)}+location.hash)`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
